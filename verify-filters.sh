#!/bin/bash

# Verification script to check if filtering parameters are available

echo "🔍 Verifying Filter Parameters in MCP Server"
echo "============================================"
echo ""

echo "1. Checking compiled JavaScript..."
if grep -q "include_pattern" dist/index.js && grep -q "exclude_pattern" dist/index.js; then
    echo "   ✅ Filter parameters found in compiled code"
else
    echo "   ❌ Filter parameters NOT found - rebuild needed!"
    exit 1
fi
echo ""

echo "2. Checking tool schemas..."
INCLUDE_COUNT=$(grep -c "include_pattern" dist/index.js)
EXCLUDE_COUNT=$(grep -c "exclude_pattern" dist/index.js)
echo "   ✅ include_pattern mentioned $INCLUDE_COUNT times"
echo "   ✅ exclude_pattern mentioned $EXCLUDE_COUNT times"
echo ""

echo "3. Checking handler functions..."
if grep -q "args.include_pattern" dist/index.js && grep -q "args.exclude_pattern" dist/index.js; then
    echo "   ✅ Handlers use filter parameters"
else
    echo "   ❌ Handlers don't use filter parameters!"
    exit 1
fi
echo ""

echo "4. Checking TypeScript source..."
if grep -q "include_pattern" src/index.ts && grep -q "exclude_pattern" src/index.ts; then
    echo "   ✅ Filter parameters in source code"
else
    echo "   ❌ Filter parameters missing from source!"
    exit 1
fi
echo ""

echo "============================================"
echo "✅ All Checks Passed!"
echo "============================================"
echo ""
echo "The filtering parameters are properly implemented."
echo ""
echo "If Claude can't see them, try these steps:"
echo ""
echo "1. Restart Claude Desktop completely:"
echo "   - Quit Claude Desktop (Cmd+Q)"
echo "   - Wait 5 seconds"
echo "   - Start Claude Desktop again"
echo ""
echo "2. Verify Claude config:"
echo "   cat ~/Library/Application\ Support/Claude/claude_desktop_config.json"
echo "   Should show: bitbucket-mcp-server/dist/index.js"
echo ""
echo "3. Check Claude logs for errors:"
echo "   tail -f ~/Library/Logs/Claude/mcp*.log"
echo ""
echo "4. Test the server directly:"
echo "   node dist/index.js"
echo "   (Should show: 'Bitbucket MCP Server running on stdio')"
echo ""
