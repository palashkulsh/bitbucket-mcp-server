# Configuring Bitbucket MCP Server with Claude Desktop

## Your Configuration Path

The configuration file you need to edit is:
```
~/Library/Application Support/Claude/claude_desktop_config.json
```

## Configuration to Add

You need to add the Bitbucket MCP server to your existing MCP servers. Based on your setup, you likely already have other servers configured. Here's what to add:

```json
{
  "mcpServers": {
    "bitbucket": {
      "command": "node",
      "args": ["/Users/palashkulshreshtha/Documents/programs/mygit/office/bitbucket-mcp-server/dist/index.js"]
    }
  }
}
```

## If You Already Have MCP Servers Configured

If you already have servers like Prometheus, Google Slides, Atlassian, SonarQube, or Slack configured, your config will look like this:

```json
{
  "mcpServers": {
    "prometheus": {
      "command": "...",
      "args": [...]
    },
    "google-slides": {
      "command": "...",
      "args": [...]
    },
    "bitbucket": {
      "command": "node",
      "args": ["/Users/palashkulshreshtha/Documents/programs/mygit/office/bitbucket-mcp-server/dist/index.js"]
    }
  }
}
```

## Step-by-Step Setup

### 1. Open Claude Desktop Config

```bash
# Open in your default editor
open "~/Library/Application Support/Claude/claude_desktop_config.json"

# Or edit with VS Code
code "~/Library/Application Support/Claude/claude_desktop_config.json"

# Or edit with nano
nano "~/Library/Application Support/Claude/claude_desktop_config.json"
```

### 2. Add the Bitbucket Server

Add this entry to your `mcpServers` object:

```json
"bitbucket": {
  "command": "node",
  "args": ["/Users/palashkulshreshtha/Documents/programs/mygit/office/bitbucket-mcp-server/dist/index.js"]
}
```

**Important:** Make sure to add a comma after the previous server entry!

### 3. Save and Close the File

### 4. Restart Claude Desktop

Completely quit and restart Claude Desktop for the changes to take effect.

### 5. Verify It's Working

After restart, you can verify the server is loaded by:
1. Looking in Claude Desktop's logs (if available)
2. Trying a query like: "Show me the diff for https://bitbucket.org/workspace/repo/pull-requests/123"

## Full Example Configuration

Here's what a complete config might look like with multiple servers:

```json
{
  "mcpServers": {
    "prometheus": {
      "command": "npx",
      "args": ["-y", "@your-org/prometheus-mcp"]
    },
    "google-slides": {
      "command": "npx",
      "args": ["-y", "@your-org/google-slides-mcp"]
    },
    "atlassian": {
      "command": "npx",
      "args": ["-y", "@your-org/atlassian-mcp"]
    },
    "sonarqube": {
      "command": "npx",
      "args": ["-y", "@your-org/sonarqube-mcp"]
    },
    "slack": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-slack"]
    },
    "bitbucket": {
      "command": "node",
      "args": ["/Users/palashkulshreshtha/Documents/programs/mygit/office/bitbucket-mcp-server/dist/index.js"]
    }
  }
}
```

## Troubleshooting

### Config File Doesn't Exist

If the config file doesn't exist, create it:

```bash
mkdir -p ~/Library/Application\ Support/Claude
echo '{"mcpServers":{}}' > ~/Library/Application\ Support/Claude/claude_desktop_config.json
```

Then add the bitbucket server configuration.

### Server Not Loading

1. **Check the logs:**
   ```bash
   tail -f ~/Library/Logs/Claude/mcp*.log
   ```

2. **Verify the path is correct:**
   ```bash
   ls -la /Users/palashkulshreshtha/Documents/programs/mygit/office/bitbucket-mcp-server/dist/index.js
   ```

3. **Test the server manually:**
   ```bash
   node /Users/palashkulshreshtha/Documents/programs/mygit/office/bitbucket-mcp-server/dist/index.js
   ```

### Authentication Errors

Make sure you have either:
- `~/.bitbucketconfigrc` with valid credentials (from bitbucket-cmd)
- Or environment variables set:
  ```bash
  export BITBUCKET_USERNAME="your-username"
  export BITBUCKET_APP_PASSWORD="your-app-password"
  ```

## Using the Server

Once configured, you can ask Claude:

```
"Show me the diff for https://bitbucket.org/workspace/repo/pull-requests/123"

"What files changed in this PR: https://bitbucket.org/workspace/repo/pull-requests/123"

"Give me details about PR https://bitbucket.org/workspace/repo/pull-requests/123"

"Analyze the changes in PR 123 from workspace/repo"
```

## Available Tools

The server provides these tools to Claude:

1. **get_pr_diff** - Get the unified diff showing line-by-line changes
2. **get_pr_diffstat** - Get statistics about file changes (lines added/removed)
3. **get_pr_info** - Get PR details (title, author, reviewers, status, etc.)

Claude will automatically choose the right tool based on your question!

## Next Steps

1. ✅ Configuration added to Claude Desktop config
2. ✅ Claude Desktop restarted
3. ✅ Try asking Claude about a Bitbucket PR
4. ✅ Enjoy seamless PR reviews with AI assistance!
