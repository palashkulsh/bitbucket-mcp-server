# 📖 Bitbucket MCP Server - Documentation Index

Welcome! This is your complete Bitbucket MCP Server for Claude Desktop integration.

## 🚀 Quick Navigation

### Getting Started (Choose One)

1. **⚡ Super Quick Start** (5 minutes)
   - Read: [`QUICKSTART.md`](./QUICKSTART.md)
   - Run: `./show-config.sh`
   - Add config to Claude Desktop
   - Done!

2. **📚 Detailed Setup** (10 minutes)
   - Read: [`CLAUDE_SETUP.md`](./CLAUDE_SETUP.md)
   - Step-by-step configuration guide
   - Troubleshooting included

### Documentation

| Document | What's Inside | When to Read |
|----------|--------------|--------------|
| [`README.md`](./README.md) | Complete reference documentation | For full details and API reference |
| [`QUICKSTART.md`](./QUICKSTART.md) | Fast setup guide | When you want to get started ASAP |
| [`CLAUDE_SETUP.md`](./CLAUDE_SETUP.md) | Claude Desktop configuration | When configuring Claude Desktop |
| [`EXAMPLES.md`](./EXAMPLES.md) | Real usage examples | To learn how to use with Claude |
| [`PROJECT_SUMMARY.md`](./PROJECT_SUMMARY.md) | High-level overview | To understand what was built |
| This file (`INDEX.md`) | Navigation guide | You're reading it now! |

### Scripts

| Script | Purpose | Usage |
|--------|---------|-------|
| `./test.sh` | Verify setup and show config | `./test.sh` |
| `./show-config.sh` | Display Claude config snippet | `./show-config.sh` |

## 🎯 What Does This Do?

This MCP server enables Claude Desktop to:
- Read Bitbucket pull request diffs
- Get file change statistics (diffstat)
- Fetch PR information (title, author, reviewers, etc.)

Just give Claude a PR URL and ask questions!

## 📋 Setup Checklist

- [ ] Dependencies installed (`npm install` - already done!)
- [ ] Project built (`npm run build` - already done!)
- [ ] Authentication configured (check with `./test.sh`)
- [ ] Claude Desktop config updated (see `./show-config.sh`)
- [ ] Claude Desktop restarted
- [ ] Test with a real PR URL

## 🔐 Authentication

The server uses your existing Bitbucket authentication from:
- `~/.bitbucketconfigrc` (same as bitbucket-cmd)
- Or environment variables: `BITBUCKET_USERNAME`, `BITBUCKET_APP_PASSWORD`

**Already configured?** If you use `bitbucket-cmd`, you're all set!

## 💡 Example Usage

Once configured in Claude Desktop, you can ask:

```
"Show me the diff for https://bitbucket.org/workspace/repo/pull-requests/123"

"What files changed in this PR: https://bitbucket.org/workspace/repo/pull-requests/456"

"Analyze the changes in PR https://bitbucket.org/workspace/repo/pull-requests/789"

"Is PR 123 ready to merge?" (with PR URL context)
```

## 🛠️ Available Tools

Claude has access to these tools:

1. **get_pr_diff** - Get unified diff (line-by-line changes)
2. **get_pr_diffstat** - Get file statistics (lines added/removed)
3. **get_pr_info** - Get PR details (metadata, reviewers, status)

Claude automatically picks the right tool based on your question!

## 📁 Project Structure

```
bitbucket-mcp-server/
├── 📄 Documentation
│   ├── INDEX.md (you are here)
│   ├── README.md
│   ├── QUICKSTART.md
│   ├── CLAUDE_SETUP.md
│   ├── EXAMPLES.md
│   └── PROJECT_SUMMARY.md
│
├── 🔧 Configuration
│   ├── package.json
│   ├── tsconfig.json
│   ├── .gitignore
│   └── .npmignore
│
├── 📜 Scripts
│   ├── test.sh
│   └── show-config.sh
│
├── 💻 Source Code
│   └── src/
│       ├── index.ts (MCP server)
│       └── bitbucket-client.ts (API client)
│
└── 📦 Build Output
    └── dist/ (compiled JavaScript)
```

## 🎓 Learning Path

### Path 1: I Just Want It Working (Fastest)
1. Run `./show-config.sh`
2. Copy config to Claude Desktop
3. Restart Claude
4. Try it!

### Path 2: I Want to Understand (Recommended)
1. Read [`QUICKSTART.md`](./QUICKSTART.md)
2. Read [`EXAMPLES.md`](./EXAMPLES.md)
3. Configure Claude Desktop using [`CLAUDE_SETUP.md`](./CLAUDE_SETUP.md)
4. Try it and learn by doing!

### Path 3: I Want All the Details
1. Read [`PROJECT_SUMMARY.md`](./PROJECT_SUMMARY.md)
2. Read [`README.md`](./README.md)
3. Read [`CLAUDE_SETUP.md`](./CLAUDE_SETUP.md)
4. Browse [`EXAMPLES.md`](./EXAMPLES.md)
5. Check the source code in `src/`

## 🔍 Troubleshooting

### Quick Checks

**Not working?** Run these:

```bash
# 1. Verify everything is built
./test.sh

# 2. Show configuration
./show-config.sh

# 3. Test manually
npx @modelcontextprotocol/inspector node dist/index.js
```

### Common Issues

| Issue | Solution | Where to Look |
|-------|----------|---------------|
| Authentication error | Configure `~/.bitbucketconfigrc` or env vars | [`README.md`](./README.md) |
| Server not loading | Check Claude config path | [`CLAUDE_SETUP.md`](./CLAUDE_SETUP.md) |
| Invalid URL | Use full Bitbucket PR URL | [`EXAMPLES.md`](./EXAMPLES.md) |
| Build errors | Run `npm install && npm run build` | Terminal output |

## 🤝 Integration with bitbucket-cmd

This server complements your existing `bitbucket-cmd` CLI:

| Tool | Best For | Interface |
|------|----------|-----------|
| **bitbucket-cmd** | Direct PR operations | Terminal CLI |
| **bitbucket-mcp-server** | AI-powered analysis | Claude Desktop |

Both share the same authentication - configure once, use both!

## 📊 Feature Comparison

| Feature | bitbucket-cmd | MCP Server |
|---------|---------------|------------|
| View Diff | ✅ | ✅ |
| View Diffstat | ✅ | ✅ |
| Get PR Info | ✅ | ✅ |
| AI Analysis | ❌ | ✅ |
| Create PR | ✅ | ❌ |
| Merge PR | ✅ | ❌ |
| Meld Integration | ✅ | ❌ |

## 🎊 Ready to Use!

Everything is set up and ready:
- ✅ Code written (TypeScript)
- ✅ Dependencies installed
- ✅ Project built (JavaScript in `dist/`)
- ✅ Documentation complete
- ✅ Test scripts ready

**Next Step:** Configure Claude Desktop!

Run: `./show-config.sh` to see your configuration.

## 📞 Need Help?

1. Check [`CLAUDE_SETUP.md`](./CLAUDE_SETUP.md) for configuration help
2. Read [`EXAMPLES.md`](./EXAMPLES.md) for usage examples
3. Run `./test.sh` to verify your setup
4. Check Claude Desktop logs: `~/Library/Logs/Claude/`

## 🚀 Let's Go!

You're all set! Configure Claude Desktop and start reviewing PRs with AI assistance.

**Quick command to get started:**
```bash
./show-config.sh
```

Then add that configuration to Claude Desktop, restart, and enjoy! 🎉

---

**Built with:** TypeScript, MCP SDK, Bitbucket Cloud API  
**Compatible with:** Claude Desktop, any MCP client  
**License:** MIT
