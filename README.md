# Bitbucket MCP Server

A Model Context Protocol (MCP) server that provides tools for interacting with Bitbucket pull requests, including diff and diffstat operations.

## Features

- **get_pr_diff**: Get the unified diff for a pull request with optional file filtering
- **get_pr_diffstat**: Get file change statistics (lines added/removed per file) with optional filtering
- **get_pr_info**: Get detailed PR information (title, author, reviewers, status, etc.)
- **File Filtering**: Include/exclude files using glob patterns (`*.js`, `src/**/*.ts`, etc.)

## What's New

### v1.1.0 - File Filtering
- ✨ **Include Pattern**: Only show files matching a pattern (e.g., `**/*.js` for JavaScript files)
- ✨ **Exclude Pattern**: Hide files matching a pattern (e.g., `**/*.test.js` for test files)
- ✨ **Combined Filtering**: Use both include and exclude patterns together
- 📚 See [FILTERING_GUIDE.md](./FILTERING_GUIDE.md) for detailed examples

## Installation 

```bash
npm install
npm run build
```

## Configuration

The server uses the same authentication configuration as `bitbucket-cmd`. You have two options:

### Option 1: Use existing bitbucket-cmd config (Recommended)

If you already have `bitbucket-cmd` configured, the MCP server will automatically use your existing `~/.bitbucketconfigrc` file.

### Option 2: Environment Variables

Set the following environment variables:

```bash
export BITBUCKET_USERNAME="your-username"
export BITBUCKET_APP_PASSWORD="your-app-password"
```

To create an app password:
1. Go to Bitbucket → Settings → Personal Bitbucket settings → App passwords
2. Click "Create app password"
3. Give it a name and select permissions (at minimum: "Pull requests - Read")
4. Copy the generated password

## Usage with Claude Desktop

Add to your Claude Desktop configuration file:

**macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`

**Windows**: `%APPDATA%/Claude/claude_desktop_config.json`

```json
{
  "mcpServers": {
    "bitbucket": {
      "command": "node",
      "args": ["/path/to/bitbucket-mcp-server/dist/index.js"]
    }
  }
}
```

Or if you installed globally:

```json
{
  "mcpServers": {
    "bitbucket": {
      "command": "bitbucket-mcp-server"
    }
  }
}
```

## Available Tools

### 1. get_pr_diff

Get the unified diff for a pull request showing line-by-line changes.

**Parameters:**
- `url` (string): Full Bitbucket PR URL
  - OR -
- `workspace` (string): Bitbucket workspace name
- `repo_slug` (string): Repository slug
- `pull_request_id` (number): Pull request ID

**Example usage in Claude:**

```
Show me the diff for https://bitbucket.org/workspace/repo/pull-requests/123
```

### 2. get_pr_diffstat

Get file change statistics showing which files changed and how many lines were added/removed.

**Parameters:** Same as `get_pr_diff`

**Example usage in Claude:**

```
What files changed in PR https://bitbucket.org/workspace/repo/pull-requests/123?
```

### 3. get_pr_info

Get detailed information about a pull request.

**Parameters:** Same as `get_pr_diff`

**Example usage in Claude:**

```
Tell me about PR https://bitbucket.org/workspace/repo/pull-requests/123
```

## Examples

### Using with PR URL

```
User: Show me the diff for https://bitbucket.org/myworkspace/myrepo/pull-requests/42

Claude: [Uses get_pr_diff tool with the URL to fetch and display the diff]
```

### Using with Direct Parameters

```
User: What are the file changes in workspace "myworkspace", repo "myrepo", PR #42?

Claude: [Uses get_pr_diffstat with workspace, repo_slug, and pull_request_id parameters]
```

### Getting PR Information

```
User: Give me details about PR https://bitbucket.org/myworkspace/myrepo/pull-requests/42

Claude: [Uses get_pr_info to fetch PR details including title, author, reviewers, status]
```

## Development

### Build

```bash
npm run build
```

### Watch Mode

```bash
npm run watch
```

### Testing Manually

You can test the MCP server using the MCP Inspector:

```bash
npx @modelcontextprotocol/inspector node dist/index.js
```

## Troubleshooting

### Authentication Issues

If you see "Bitbucket authentication not configured":

1. Check if `~/.bitbucketconfigrc` exists and has valid credentials
2. Or set environment variables:
   ```bash
   export BITBUCKET_USERNAME="your-username"
   export BITBUCKET_APP_PASSWORD="your-app-password"
   ```

### Invalid URL Format

The server supports these URL formats:
- `https://bitbucket.org/{workspace}/{repo}/pull-requests/{pr_number}`
- `https://bitbucket.org/{workspace}/{repo}/pull-requests/{pr_number}/diff`
- `https://api.bitbucket.org/2.0/repositories/{workspace}/{repo}/pullrequests/{pr_number}`

### API Rate Limits

Bitbucket API has rate limits. If you encounter rate limit errors, wait a few minutes before trying again.

## Integration with bitbucket-cmd

This MCP server is designed to work alongside the `bitbucket-cmd` CLI tool:

- **bitbucket-cmd**: Interactive CLI for developers to manage PRs
- **bitbucket-mcp-server**: MCP server for AI assistants to query PR information

Both tools share the same authentication configuration (`~/.bitbucketconfigrc`), so you only need to configure once.

## License

MIT
