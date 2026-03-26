#!/bin/bash

# Quick Configuration Script for Claude Desktop
# This script generates the exact configuration you need to add

echo "═══════════════════════════════════════════════════════════"
echo "   Bitbucket MCP Server - Claude Desktop Configuration"
echo "═══════════════════════════════════════════════════════════"
echo ""
echo "📋 Copy this configuration to your Claude Desktop config file:"
echo ""
echo "Config file location:"
echo "  ~/Library/Application Support/Claude/claude_desktop_config.json"
echo ""
echo "-----------------------------------------------------------"
echo ""
cat << 'EOF'
{
  "mcpServers": {
    "bitbucket": {
      "command": "node",
      "args": ["/Users/palashkulshreshtha/Documents/programs/mygit/office/bitbucket-mcp-server/dist/index.js"]
    }
  }
}
EOF
echo ""
echo "-----------------------------------------------------------"
echo ""
echo "If you already have other MCP servers, add only this part:"
echo ""
cat << 'EOF'
    "bitbucket": {
      "command": "node",
      "args": ["/Users/palashkulshreshtha/Documents/programs/mygit/office/bitbucket-mcp-server/dist/index.js"]
    }
EOF
echo ""
echo "-----------------------------------------------------------"
echo ""
echo "📝 Quick Steps:"
echo ""
echo "1. Open the config file:"
echo "   code ~/Library/Application\ Support/Claude/claude_desktop_config.json"
echo ""
echo "2. Add the bitbucket server configuration (see above)"
echo ""
echo "3. Save the file"
echo ""
echo "4. Restart Claude Desktop"
echo ""
echo "5. Try asking Claude:"
echo "   'Show me the diff for https://bitbucket.org/workspace/repo/pull-requests/123'"
echo ""
echo "═══════════════════════════════════════════════════════════"
echo "✅ Configuration ready to copy!"
echo "═══════════════════════════════════════════════════════════"
