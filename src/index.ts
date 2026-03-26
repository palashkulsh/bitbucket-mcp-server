#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  Tool,
} from "@modelcontextprotocol/sdk/types.js";
import { BitbucketClient } from "./bitbucket-client.js";

// Server configuration
const SERVER_NAME = "bitbucket-mcp-server";
const SERVER_VERSION = "1.0.0";

// Tool definitions
const TOOLS: Tool[] = [
  {
    name: "get_pr_diff",
    description: "Get the FULL unified diff with CODE CHANGES for a Bitbucket pull request. Shows detailed line-by-line changes including actual code. This is the complete diff output. Use get_pr_diffstat for statistics only. Warning: Can be very large for PRs with many changes. Supports filtering to include/exclude specific files.",
    inputSchema: {
      type: "object",
      properties: {
        url: {
          type: "string",
          description: "Full Bitbucket PR URL (e.g., https://bitbucket.org/workspace/repo/pull-requests/123)",
        },
        workspace: {
          type: "string",
          description: "Bitbucket workspace name (used if url not provided)",
        },
        repo_slug: {
          type: "string",
          description: "Repository slug (used if url not provided)",
        },
        pull_request_id: {
          type: "number",
          description: "Pull request ID/number (used if url not provided)",
        },
        include_pattern: {
          type: "string",
          description: "Optional glob pattern to ONLY include matching files (e.g., '*.js', 'src/**/*.ts', 'api/*.java'). Can use wildcards: * (any), ** (recursive), ? (single char)",
        },
        exclude_pattern: {
          type: "string",
          description: "Optional glob pattern to EXCLUDE matching files (e.g., '*.test.js', '**/node_modules/**', 'dist/**'). Applied after include_pattern if both specified",
        },
      },
      oneOf: [
        { required: ["url"] },
        { required: ["workspace", "repo_slug", "pull_request_id"] },
      ],
    },
  },
  {
    name: "get_pr_diffstat",
    description: "Get STATISTICS ONLY (no code) for files changed in a Bitbucket pull request. Returns a table showing: file paths, lines added/removed per file, file status (added/modified/removed), and total summary. This does NOT include actual code changes - use get_pr_diff for that. Perfect for getting a quick overview of PR scope. Supports filtering to include/exclude specific files.",
    inputSchema: {
      type: "object",
      properties: {
        url: {
          type: "string",
          description: "Full Bitbucket PR URL (e.g., https://bitbucket.org/workspace/repo/pull-requests/123)",
        },
        workspace: {
          type: "string",
          description: "Bitbucket workspace name (used if url not provided)",
        },
        repo_slug: {
          type: "string",
          description: "Repository slug (used if url not provided)",
        },
        pull_request_id: {
          type: "number",
          description: "Pull request ID/number (used if url not provided)",
        },
        include_pattern: {
          type: "string",
          description: "Optional glob pattern to ONLY include matching files (e.g., '*.js', 'src/**/*.ts', 'api/*.java'). Can use wildcards",
        },
        exclude_pattern: {
          type: "string",
          description: "Optional glob pattern to EXCLUDE matching files (e.g., '*.test.js', '**/node_modules/**', 'dist/**'). Applied after include_pattern",
        },
      },
      oneOf: [
        { required: ["url"] },
        { required: ["workspace", "repo_slug", "pull_request_id"] },
      ],
    },
  },
  {
    name: "get_pr_info",
    description: "Get detailed information about a Bitbucket pull request including title, description, author, reviewers, status, source/destination branches, and more.",
    inputSchema: {
      type: "object",
      properties: {
        url: {
          type: "string",
          description: "Full Bitbucket PR URL (e.g., https://bitbucket.org/workspace/repo/pull-requests/123)",
        },
        workspace: {
          type: "string",
          description: "Bitbucket workspace name (used if url not provided)",
        },
        repo_slug: {
          type: "string",
          description: "Repository slug (used if url not provided)",
        },
        pull_request_id: {
          type: "number",
          description: "Pull request ID/number (used if url not provided)",
        },
      },
      oneOf: [
        { required: ["url"] },
        { required: ["workspace", "repo_slug", "pull_request_id"] },
      ],
    },
  },
];

class BitbucketMCPServer {
  private server: Server;
  private bitbucketClient: BitbucketClient;

  constructor() {
    this.server = new Server(
      {
        name: SERVER_NAME,
        version: SERVER_VERSION,
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );

    // Initialize Bitbucket client
    this.bitbucketClient = new BitbucketClient();

    // Set up request handlers
    this.setupHandlers();

    // Error handling
    this.server.onerror = (error) => {
      console.error("[MCP Error]", error);
    };

    process.on("SIGINT", async () => {
      await this.server.close();
      process.exit(0);
    });
  }

  private setupHandlers() {
    // List available tools
    this.server.setRequestHandler(ListToolsRequestSchema, async () => ({
      tools: TOOLS,
    }));

    // Handle tool calls
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;

      try {
        switch (name) {
          case "get_pr_diff":
            return await this.handleGetPRDiff(args);
          case "get_pr_diffstat":
            return await this.handleGetPRDiffstat(args);
          case "get_pr_info":
            return await this.handleGetPRInfo(args);
          default:
            return {
              content: [
                {
                  type: "text",
                  text: `Unknown tool: ${name}`,
                },
              ],
              isError: true,
            };
        }
      } catch (error) {
        return {
          content: [
            {
              type: "text",
              text: `Error: ${error instanceof Error ? error.message : String(error)}`,
            },
          ],
          isError: true,
        };
      }
    });
  }

  // Helper function to match glob patterns (simple implementation)
  private matchesGlob(filePath: string, pattern: string): boolean {
    // Convert glob pattern to regex
    // ** matches any number of directories
    // * matches any characters except /
    // ? matches a single character
    
    const regexPattern = pattern
      .replace(/\*\*/g, '§RECURSIVE§') // Temporary placeholder
      .replace(/\*/g, '[^/]*')          // * matches anything except /
      .replace(/\?/g, '.')              // ? matches single char
      .replace(/§RECURSIVE§/g, '.*')    // ** matches anything including /
      .replace(/\./g, '\\.');           // Escape dots
    
    const regex = new RegExp(`^${regexPattern}$`);
    return regex.test(filePath);
  }

  // Helper function to filter diff by patterns
  private filterDiff(diff: string, includePattern?: string, excludePattern?: string): string {
    if (!includePattern && !excludePattern) {
      return diff; // No filtering needed
    }

    const lines = diff.split('\n');
    const result: string[] = [];
    let currentFile: string | null = null;
    let currentFileLines: string[] = [];
    let includeCurrentFile = true;

    for (const line of lines) {
      // Check if this is a file header (diff --git a/... b/...)
      const fileMatch = line.match(/^diff --git a\/(.*) b\/(.*)/);
      
      if (fileMatch) {
        // Save previous file if it should be included
        if (currentFile && includeCurrentFile && currentFileLines.length > 0) {
          result.push(...currentFileLines);
        }
        
        // Start new file
        currentFile = fileMatch[2]; // Use the 'b/' path (destination)
        currentFileLines = [line];
        
        // Check if this file should be included
        includeCurrentFile = true;
        
        if (includePattern) {
          includeCurrentFile = this.matchesGlob(currentFile, includePattern);
        }
        
        if (includeCurrentFile && excludePattern) {
          includeCurrentFile = !this.matchesGlob(currentFile, excludePattern);
        }
      } else {
        // Add line to current file
        currentFileLines.push(line);
      }
    }

    // Don't forget the last file
    if (currentFile && includeCurrentFile && currentFileLines.length > 0) {
      result.push(...currentFileLines);
    }

    return result.length > 0 ? result.join('\n') : '# No files match the specified patterns\n\nAll files were filtered out by include/exclude patterns.';
  }

  // Helper function to filter diffstat by patterns
  private filterDiffstat(files: any[], includePattern?: string, excludePattern?: string): any[] {
    if (!includePattern && !excludePattern) {
      return files;
    }

    return files.filter((file: any) => {
      const filePath = file.new?.path || file.old?.path || '';
      
      // Apply include pattern
      if (includePattern && !this.matchesGlob(filePath, includePattern)) {
        return false;
      }
      
      // Apply exclude pattern
      if (excludePattern && this.matchesGlob(filePath, excludePattern)) {
        return false;
      }
      
      return true;
    });
  }

  private async handleGetPRDiff(args: any) {
    const { workspace, repo_slug, pull_request_id } = this.extractPRDetails(args);
    const includePattern = args.include_pattern;
    const excludePattern = args.exclude_pattern;
    
    let diff = await this.bitbucketClient.getPRDiff(
      workspace,
      repo_slug,
      pull_request_id
    );

    // Apply filtering if patterns are provided
    if (includePattern || excludePattern) {
      diff = this.filterDiff(diff, includePattern, excludePattern);
      
      let filterInfo = '\n\n**Filters Applied:**\n';
      if (includePattern) {
        filterInfo += `- Include: \`${includePattern}\`\n`;
      }
      if (excludePattern) {
        filterInfo += `- Exclude: \`${excludePattern}\`\n`;
      }
      
      return {
        content: [
          {
            type: "text",
            text: `# Pull Request Diff (Filtered)\n\n**Workspace:** ${workspace}\n**Repository:** ${repo_slug}\n**PR #:** ${pull_request_id}${filterInfo}\n---\n\n${diff}`,
          },
        ],
      };
    }

    return {
      content: [
        {
          type: "text",
          text: `# Pull Request Diff\n\n**Workspace:** ${workspace}\n**Repository:** ${repo_slug}\n**PR #:** ${pull_request_id}\n\n---\n\n${diff}`,
        },
      ],
    };
  }

  private async handleGetPRDiffstat(args: any) {
    const { workspace, repo_slug, pull_request_id } = this.extractPRDetails(args);
    const includePattern = args.include_pattern;
    const excludePattern = args.exclude_pattern;
    
    const diffstat = await this.bitbucketClient.getPRDiffstat(
      workspace,
      repo_slug,
      pull_request_id
    );

    // Handle both array and object responses
    let files = Array.isArray(diffstat) ? diffstat : (diffstat.values || []);
    
    // Apply filtering if patterns are provided
    if (includePattern || excludePattern) {
      files = this.filterDiffstat(files, includePattern, excludePattern);
    }

    // Format diffstat as a concise table (STATISTICS ONLY, NO CODE)
    let output = `# Pull Request Diffstat (Statistics Only)\n\n`;
    output += `**Workspace:** ${workspace}\n`;
    output += `**Repository:** ${repo_slug}\n`;
    output += `**PR #:** ${pull_request_id}\n`;
    
    if (includePattern || excludePattern) {
      output += '\n**Filters Applied:**\n';
      if (includePattern) {
        output += `- Include: \`${includePattern}\`\n`;
      }
      if (excludePattern) {
        output += `- Exclude: \`${excludePattern}\`\n`;
      }
    }
    
    output += '\n';
    
    let totalAdded = 0;
    let totalRemoved = 0;
    
    if (!files || files.length === 0) {
      output += `*No file changes found${includePattern || excludePattern ? ' matching the filters' : ''}.*\n`;
    } else {
      // Create a table header
      output += `| File | Status | Lines Added | Lines Removed |\n`;
      output += `|------|--------|-------------|---------------|\n`;
      
      files.forEach((file: any) => {
        const added = file.lines_added || 0;
        const removed = file.lines_removed || 0;
        const status = file.status || 'modified';
        const filePath = file.old?.path || file.new?.path || 'unknown';
        
        totalAdded += added;
        totalRemoved += removed;

        // Format as table row
        output += `| ${filePath} | ${status} | +${added} | -${removed} |\n`;
      });

      output += `\n---\n\n`;
      output += `**Summary:**\n`;
      output += `- **Total Files:** ${files.length}\n`;
      output += `- **Total Added:** +${totalAdded} lines\n`;
      output += `- **Total Removed:** -${totalRemoved} lines\n`;
      output += `- **Net Change:** ${totalAdded - totalRemoved > 0 ? '+' : ''}${totalAdded - totalRemoved} lines\n`;
    }

    return {
      content: [
        {
          type: "text",
          text: output,
        },
      ],
    };
  }

  private async handleGetPRInfo(args: any) {
    const { workspace, repo_slug, pull_request_id } = this.extractPRDetails(args);
    
    const prInfo = await this.bitbucketClient.getPRInfo(
      workspace,
      repo_slug,
      pull_request_id
    );

    // Format PR info
    let output = `# Pull Request Information\n\n`;
    output += `**Title:** ${prInfo.title}\n`;
    output += `**State:** ${prInfo.state}\n`;
    output += `**Author:** ${prInfo.author?.display_name || 'Unknown'} (@${prInfo.author?.nickname || 'unknown'})\n`;
    output += `**Created:** ${new Date(prInfo.created_on).toLocaleString()}\n`;
    output += `**Updated:** ${new Date(prInfo.updated_on).toLocaleString()}\n\n`;
    
    output += `## Branches\n`;
    output += `- **Source:** ${prInfo.source?.branch?.name || 'unknown'}\n`;
    output += `- **Destination:** ${prInfo.destination?.branch?.name || 'unknown'}\n\n`;
    
    if (prInfo.description) {
      output += `## Description\n\n${prInfo.description}\n\n`;
    }
    
    if (prInfo.reviewers && prInfo.reviewers.length > 0) {
      output += `## Reviewers\n`;
      prInfo.reviewers.forEach((reviewer: any) => {
        const approved = reviewer.approved ? '✅' : '⏳';
        output += `- ${approved} ${reviewer.display_name || reviewer.nickname || 'Unknown'}\n`;
      });
      output += `\n`;
    }
    
    if (prInfo.participants && prInfo.participants.length > 0) {
      output += `## Participants\n`;
      prInfo.participants.forEach((participant: any) => {
        output += `- ${participant.user?.display_name || participant.user?.nickname || 'Unknown'} (${participant.role})\n`;
      });
      output += `\n`;
    }
    
    output += `## Links\n`;
    output += `- **PR URL:** ${prInfo.links?.html?.href || 'N/A'}\n`;
    output += `- **API URL:** ${prInfo.links?.self?.href || 'N/A'}\n`;

    return {
      content: [
        {
          type: "text",
          text: output,
        },
      ],
    };
  }

  private extractPRDetails(args: any): { workspace: string; repo_slug: string; pull_request_id: number } {
    if (args.url) {
      // Parse URL to extract workspace, repo_slug, and PR ID
      const urlPatterns = [
        /bitbucket\.org\/([^\/]+)\/([^\/]+)\/pull-requests\/(\d+)/,
        /api\.bitbucket\.org\/2\.0\/repositories\/([^\/]+)\/([^\/]+)\/pullrequests\/(\d+)/,
      ];

      for (const pattern of urlPatterns) {
        const match = args.url.match(pattern);
        if (match) {
          return {
            workspace: match[1],
            repo_slug: match[2],
            pull_request_id: parseInt(match[3], 10),
          };
        }
      }

      throw new Error("Invalid Bitbucket PR URL format");
    }

    // Use direct parameters
    if (!args.workspace || !args.repo_slug || !args.pull_request_id) {
      throw new Error("Missing required parameters: workspace, repo_slug, and pull_request_id");
    }

    return {
      workspace: args.workspace,
      repo_slug: args.repo_slug,
      pull_request_id: args.pull_request_id,
    };
  }

  async run() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error("Bitbucket MCP Server running on stdio");
  }
}

// Start the server
const server = new BitbucketMCPServer();
server.run().catch(console.error);
