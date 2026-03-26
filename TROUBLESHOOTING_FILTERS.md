# Troubleshooting: Filter Parameters Not Visible

## Problem
Another agent/Claude instance cannot see or use the `include_pattern` and `exclude_pattern` parameters.

## Verification
The parameters ARE implemented and compiled:

```bash
cd /Users/palashkulshreshtha/Documents/programs/mygit/office/bitbucket-mcp-server
./verify-filters.sh
```

**Result:** ✅ All checks pass - parameters exist in code

## Root Cause
The MCP client (Claude Desktop) hasn't reloaded the server definition.

## Solutions

### Solution 1: Full Claude Desktop Restart (Recommended)
```bash
# 1. Quit Claude Desktop completely
# Press Cmd+Q or use Menu → Quit

# 2. Wait 5-10 seconds

# 3. Start Claude Desktop again

# 4. Wait for all MCP servers to load (check status bar)

# 5. Try using the filter parameters
```

### Solution 2: Reload MCP Configuration
```bash
# 1. Open Claude Desktop config
open ~/Library/Application\ Support/Claude/claude_desktop_config.json

# 2. Remove the bitbucket server entry temporarily
# 3. Save and wait 5 seconds
# 4. Add the bitbucket server entry back
# 5. Save
# 6. Restart Claude Desktop
```

### Solution 3: Clear MCP Cache (If Exists)
```bash
# Claude Desktop might cache tool schemas
# Try clearing any caches:
rm -rf ~/Library/Caches/Claude/*
# Then restart Claude Desktop
```

### Solution 4: Check Current Configuration
```bash
# Make sure the path is correct in Claude config:
cat ~/Library/Application\ Support/Claude/claude_desktop_config.json

# Should show:
# "bitbucket": {
#   "command": "node",
#   "args": ["/Users/palashkulshreshtha/Documents/programs/mygit/office/bitbucket-mcp-server/dist/index.js"]
# }
```

### Solution 5: Verify Server Starts Correctly
```bash
# Test the server manually
cd /Users/palashkulshreshtha/Documents/programs/mygit/office/bitbucket-mcp-server
node dist/index.js

# Should output:
# Bitbucket MCP Server running on stdio

# If error, check:
# - Node.js version (needs ES2022 support)
# - Dependencies installed (npm install)
# - Build completed (npm run build)
```

## How to Test If It's Working

After restarting Claude Desktop, ask:

```
"What parameters does the get_pr_diff tool accept?"
```

Claude should list:
- url
- workspace
- repo_slug
- pull_request_id
- **include_pattern** ← Should be visible
- **exclude_pattern** ← Should be visible

## Example Usage to Verify

Try this in Claude:

```
"Show me only JavaScript files from PR https://bitbucket.org/workspace/repo/pull-requests/123"
```

If working, Claude will use:
```json
{
  "url": "https://...",
  "include_pattern": "**/*.js"
}
```

## Check MCP Logs

```bash
# Check for errors when server loads
tail -50 ~/Library/Logs/Claude/mcp*.log

# Look for:
# - "Bitbucket MCP Server running" (good!)
# - Any error messages (investigate)
# - Tool registration messages
```

## Alternative: Use MCP Inspector

Test the server independently of Claude:

```bash
cd /Users/palashkulshreshtha/Documents/programs/mygit/office/bitbucket-mcp-server

# Install MCP Inspector
npm install -g @modelcontextprotocol/inspector

# Run inspector
npx @modelcontextprotocol/inspector node dist/index.js
```

This opens a web UI where you can:
1. See all available tools
2. View their schemas (including include_pattern and exclude_pattern)
3. Test calls directly

## Confirmation

Run this to confirm parameters are in compiled code:

```bash
cd /Users/palashkulshreshtha/Documents/programs/mygit/office/bitbucket-mcp-server
node show-schemas.mjs
```

Expected output:
```
Tool 1: get_pr_diff
----------------------------------------------------------------------
Parameters:
  - url
  - workspace
  - repo_slug
  - pull_request_id
  - include_pattern  ← MUST be here
  - exclude_pattern  ← MUST be here

Tool 2: get_pr_diffstat
----------------------------------------------------------------------
Parameters:
  - url
  - workspace
  - repo_slug
  - pull_request_id
  - include_pattern  ← MUST be here
  - exclude_pattern  ← MUST be here
```

## If Still Not Working

The most common issue is **Claude Desktop not reloading**. Try this nuclear option:

```bash
# 1. Completely quit Claude Desktop (Cmd+Q)
# 2. Kill any remaining processes
killall Claude 2>/dev/null || true

# 3. Wait 10 seconds
sleep 10

# 4. Start Claude Desktop fresh
open -a Claude

# 5. Wait for it to fully load
# 6. Try again
```

## Status Verification

✅ **Server Built:** `dist/index.js` exists and is recent  
✅ **Parameters Included:** Verified with grep and scripts  
✅ **Handlers Implemented:** Code uses the parameters  
✅ **Documentation Complete:** `FILTERING_GUIDE.md` explains usage  

**The server is correct.** The issue is with Claude Desktop not reloading the updated server definition.

## Quick Fix Summary

**Most Likely Fix:**
1. Quit Claude Desktop (Cmd+Q)
2. Wait 10 seconds
3. Start Claude Desktop
4. Test with: "Show me only .js files in PR <url>"

This should work! The parameters are definitely implemented and available.
