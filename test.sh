#!/bin/bash

# Test script for Bitbucket MCP Server
# This script helps verify the server is working correctly

echo "🔍 Bitbucket MCP Server - Test Script"
echo "======================================"
echo ""

# Check if dist directory exists
if [ ! -d "dist" ]; then
    echo "❌ dist directory not found. Running build..."
    npm run build
    echo ""
fi

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "❌ node_modules not found. Running npm install..."
    npm install
    echo ""
fi

echo "✅ Build artifacts found"
echo ""

# Check authentication configuration
echo "🔐 Checking Authentication Configuration..."
echo ""

if [ -f ~/.bitbucketconfigrc ]; then
    echo "✅ Found ~/.bitbucketconfigrc"
    echo "   The server will use this for authentication"
elif [ ! -z "$BITBUCKET_USERNAME" ] && [ ! -z "$BITBUCKET_APP_PASSWORD" ]; then
    echo "✅ Found environment variables:"
    echo "   BITBUCKET_USERNAME=$BITBUCKET_USERNAME"
    echo "   BITBUCKET_APP_PASSWORD=***"
else
    echo "⚠️  No authentication found!"
    echo ""
    echo "Please configure authentication using one of these methods:"
    echo ""
    echo "Method 1: Use bitbucket-cmd (recommended)"
    echo "  cd /path/to/any/repo"
    echo "  bitbucket config"
    echo ""
    echo "Method 2: Environment variables"
    echo "  export BITBUCKET_USERNAME='your-username'"
    echo "  export BITBUCKET_APP_PASSWORD='your-app-password'"
    echo ""
    echo "Method 3: Create ~/.bitbucketconfigrc manually"
    echo "  See README.md for format"
    echo ""
    exit 1
fi

echo ""
echo "📝 Example Usage with Claude:"
echo "======================================"
echo ""
echo "Once configured in Claude Desktop, you can ask:"
echo ""
echo "  'Show me the diff for https://bitbucket.org/workspace/repo/pull-requests/123'"
echo "  'What files changed in PR https://bitbucket.org/workspace/repo/pull-requests/123'"
echo "  'Tell me about PR https://bitbucket.org/workspace/repo/pull-requests/123'"
echo ""
echo ""
echo "📋 Claude Desktop Configuration:"
echo "======================================"
echo ""
echo "Add this to ~/Library/Application Support/Claude/claude_desktop_config.json:"
echo ""
echo "{"
echo "  \"mcpServers\": {"
echo "    \"bitbucket\": {"
echo "      \"command\": \"node\","
echo "      \"args\": [\"$(pwd)/dist/index.js\"]"
echo "    }"
echo "  }"
echo "}"
echo ""
echo ""
echo "🧪 Manual Testing with MCP Inspector:"
echo "======================================"
echo ""
echo "Run this command to test interactively:"
echo "  npx @modelcontextprotocol/inspector node dist/index.js"
echo ""
echo ""
echo "✅ Setup Complete!"
echo ""
echo "Next steps:"
echo "1. Add configuration to Claude Desktop (see above)"
echo "2. Restart Claude Desktop"
echo "3. Try asking Claude about a Bitbucket PR!"
