# Understanding Diff vs Diffstat

## Quick Reference

| Tool | What It Shows | Use When |
|------|--------------|----------|
| **get_pr_diffstat** | Statistics only (file list, line counts) | You want to see WHAT changed (files, scope) |
| **get_pr_diff** | Full code changes (line-by-line) | You want to see HOW it changed (actual code) |

## 1. get_pr_diffstat - Statistics Only ✅

### What You Get:
- List of files that changed
- Number of lines added per file
- Number of lines removed per file
- File status (added/modified/removed/renamed)
- Total summary

### What You DON'T Get:
- ❌ No actual code
- ❌ No line-by-line changes
- ❌ No diff hunks

### Example Output:
```
# Pull Request Diffstat (Statistics Only)

| File | Status | Lines Added | Lines Removed |
|------|--------|-------------|---------------|
| api/users.js | modified | +15 | -8 |
| tests/users.test.js | added | +45 | -0 |
| README.md | modified | +5 | -2 |

---

Summary:
- Total Files: 3
- Total Added: +65 lines
- Total Removed: -10 lines
- Net Change: +55 lines
```

### When to Use:
- Quick overview of PR scope
- See which files changed
- Understand size of changes
- Code review planning

---

## 2. get_pr_diff - Full Code Changes ✅

### What You Get:
- Complete unified diff format
- Line-by-line code changes
- Context lines around changes
- Diff hunks with line numbers
- Actual code additions and deletions

### What You DON'T Get:
- ❌ Not a summary (full details)
- ❌ Can be very large

### Example Output:
```
# Pull Request Diff

diff --git a/api/users.js b/api/users.js
index 1234567..abcdefg 100644
--- a/api/users.js
+++ b/api/users.js
@@ -10,7 +10,7 @@ function getUser(id) {
   return db.query('SELECT * FROM users WHERE id = ?', [id]);
 }
 
-function createUser(name, email) {
+function createUser(name, email, role) {
   return db.query(
-    'INSERT INTO users (name, email) VALUES (?, ?)',
-    [name, email]
+    'INSERT INTO users (name, email, role) VALUES (?, ?, ?)',
+    [name, email, role]
   );
 }
```

### When to Use:
- Review actual code changes
- Understand implementation details
- Check for bugs or issues
- Deep code review

---

## Usage Recommendations

### Workflow 1: Quick Review
```
1. Use diffstat first → See scope
2. If interested → Use diff for details
```

Example questions for Claude:
1. "What files changed in [PR URL]?" → Uses diffstat
2. "Show me the changes to api/users.js" → Uses diff

### Workflow 2: Large PRs
```
1. Use diffstat → See all files
2. Use diff only for specific files you care about
```

### Workflow 3: PR Size Check
```
Use diffstat → Quick size assessment
If < 500 lines total → Safe to review diff
If > 500 lines → Review diffstat first, then selective diff
```

## Common Questions

### Q: Why is diffstat showing code?
**A:** It shouldn't! Diffstat ONLY shows statistics. If you're seeing code, you're probably using `get_pr_diff` instead. The MCP server has clear separation:
- `get_pr_diffstat` → Statistics table (no code)
- `get_pr_diff` → Full code changes

### Q: When should I use each?
**A:** 
- **First look at PR:** Use diffstat
- **Need to review code:** Use diff
- **Understanding scope:** Use diffstat
- **Finding bugs:** Use diff

### Q: Can I get both?
**A:** Yes! Ask Claude to "show me statistics and code for [PR URL]" and it will use both tools.

## Examples with Claude

### Example 1: Statistics Only
**You ask:** "What files changed in https://bitbucket.org/workspace/repo/pull-requests/123?"

**Claude uses:** `get_pr_diffstat`

**You get:** Table of files with line counts (NO CODE)

---

### Example 2: Full Code
**You ask:** "Show me the actual changes in https://bitbucket.org/workspace/repo/pull-requests/123"

**Claude uses:** `get_pr_diff`

**You get:** Complete unified diff with code

---

### Example 3: Both
**You ask:** "Give me a full review of https://bitbucket.org/workspace/repo/pull-requests/123"

**Claude uses:** Both `get_pr_diffstat` AND `get_pr_diff`

**You get:** Statistics first, then detailed code analysis

---

## Testing

Run this to see the difference:
```bash
cd /Users/palashkulshreshtha/Documents/programs/mygit/office/bitbucket-mcp-server
node compare-outputs.mjs
```

This will show you exactly what each tool returns.

## Summary

✅ **get_pr_diffstat** = Fast, concise, statistics only  
✅ **get_pr_diff** = Complete, detailed, full code changes  
✅ Both tools are working correctly  
✅ Claude will automatically choose the right tool based on your question
