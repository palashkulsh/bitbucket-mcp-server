# Bitbucket MCP Server

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Build the server:**
   ```bash
   npm run build
   ```

3. **Configure authentication** (choose one):
   
   **Option A:** Use existing bitbucket-cmd config (if you have it)
   - No action needed! It will use `~/.bitbucketconfigrc`
   
   **Option B:** Set environment variables
   ```bash
   export BITBUCKET_USERNAME="your-username"
   export BITBUCKET_APP_PASSWORD="your-app-password"
   ```

4. **Test the server:**
   ```bash
   npx @modelcontextprotocol/inspector node dist/index.js
   ```

5. **Add to Claude Desktop:**
   
   Edit: `~/Library/Application Support/Claude/claude_desktop_config.json`
   
   ```json
   {
     "mcpServers": {
       "bitbucket": {
         "command": "node",
         "args": ["/full/path/to/bitbucket-mcp-server/dist/index.js"]
       }
     }
   }
   ```

6. **Restart Claude Desktop**

## Usage Examples

Once configured, you can ask Claude:

- "Show me the diff for https://bitbucket.org/workspace/repo/pull-requests/123"
- "What files changed in this PR: https://bitbucket.org/workspace/repo/pull-requests/123"
- "Give me details about PR https://bitbucket.org/workspace/repo/pull-requests/123"
- "Summarize the changes in PR 123 from workspace/repo"

## Features

✅ Get PR diffs (unified diff format)  
✅ Get PR diffstat (file change statistics)  
✅ Get PR information (title, author, reviewers, status)  
✅ Support for both URL and direct parameters  
✅ Uses same auth as bitbucket-cmd  
✅ Works with Claude Desktop and other MCP clients  

## Troubleshooting

**"Authentication not configured"**
- Make sure you've set up either `~/.bitbucketconfigrc` or environment variables
- Check that your Bitbucket app password has "Pull requests - Read" permission

**"Invalid URL format"**
- Use full Bitbucket PR URLs like: `https://bitbucket.org/workspace/repo/pull-requests/123`

**Server not showing in Claude**
- Check Claude Desktop logs: `~/Library/Logs/Claude/`
- Make sure the path in config is absolute
- Restart Claude Desktop after config changes
