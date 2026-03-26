# File Filtering for Diffs and Diffstats

## Overview

The Bitbucket MCP Server now supports filtering PR diffs and diffstats by file patterns. This allows you to focus on specific files or exclude unwanted files from your review.

## Features

### Include Pattern
Only show files that match a specific pattern.

### Exclude Pattern  
Hide files that match a specific pattern.

### Combined Filtering
Use both include and exclude patterns together (include is applied first, then exclude).

## Glob Pattern Syntax

| Pattern | Matches | Example |
|---------|---------|---------|
| `*` | Any characters except `/` | `*.js` matches all JS files in current level |
| `**` | Any characters including `/` (recursive) | `**/*.js` matches all JS files in any directory |
| `?` | Single character | `test?.js` matches `test1.js`, `testA.js` |
| Literal | Exact match | `src/api/users.js` matches only that file |

## Usage Examples

### Example 1: Only JavaScript Files
```
Ask Claude: "Show me only the JavaScript changes in PR https://..."
```

Claude will use `get_pr_diff` with:
- `include_pattern`: `**/*.js`

### Example 2: Exclude Test Files
```
Ask Claude: "Show me the diff excluding test files for PR https://..."
```

Claude will use `get_pr_diff` with:
- `exclude_pattern`: `**/*.test.js`

### Example 3: Only API Files, Excluding Tests
```
Ask Claude: "Show me changes in api/ folder but not test files"
```

Claude will use `get_pr_diff` with:
- `include_pattern`: `api/**`
- `exclude_pattern`: `**/*.test.js`

### Example 4: Exclude Multiple Patterns
To exclude multiple patterns, use the most specific pattern or ask Claude to make multiple calls:
```
"Show me changes excluding node_modules and dist folders"
```

Claude might use:
- `exclude_pattern`: `**/node_modules/**` (first call)
- Then manually mention dist should also be excluded

### Example 5: Specific File Type in Specific Folder
```
"Show me TypeScript changes in the src directory"
```

Claude will use:
- `include_pattern`: `src/**/*.ts`

## Diffstat with Filtering

Same patterns work for diffstat:

```
"Show me statistics for only Java files"
```

Claude will use `get_pr_diffstat` with:
- `include_pattern`: `**/*.java`

Output:
```
# Pull Request Diffstat (Statistics Only)

**Workspace:** workspace-name
**Repository:** repo-name
**PR #:** 123

**Filters Applied:**
- Include: `**/*.java`

| File | Status | Lines Added | Lines Removed |
|------|--------|-------------|---------------|
| src/main/java/api/Users.java | modified | +25 | -10 |
| src/main/java/service/Auth.java | modified | +15 | -5 |

---

**Summary:**
- **Total Files:** 2
- **Total Added:** +40 lines
- **Total Removed:** -15 lines
```

## Common Use Cases

### 1. Review Only Source Code (Exclude Config/Docs)
```
"Show me code changes only, excluding markdown and config files"
```
- `exclude_pattern`: `**/*.md`

### 2. Focus on Frontend Changes
```
"Show me only frontend changes (React components)"
```
- `include_pattern`: `src/components/**/*.tsx`

### 3. Review Backend API Changes
```
"Show me changes in the API layer"
```
- `include_pattern`: `**/api/**`

### 4. Exclude Generated Files
```
"Show me diff but exclude generated and build files"
```
- `exclude_pattern`: `dist/**`

### 5. Review Database Migrations Only
```
"Show me only database migration files"
```
- `include_pattern`: `**/migrations/**/*.sql`

## Pattern Examples

| Pattern | What It Matches |
|---------|-----------------|
| `*.js` | All `.js` files in root directory only |
| `**/*.js` | All `.js` files in any directory (recursive) |
| `src/**/*.ts` | All `.ts` files anywhere under `src/` |
| `**/*.test.js` | All test files anywhere |
| `**/node_modules/**` | Everything in node_modules (any level) |
| `dist/**` | Everything under dist/ |
| `*.{js,ts}` | NOT SUPPORTED - use multiple patterns or ask Claude to filter |
| `!(*.test.js)` | NOT SUPPORTED - use exclude_pattern instead |

## How It Works

1. **Diff Filtering**: Parses the unified diff format, identifies file headers, and only includes/excludes entire file diffs based on patterns.

2. **Diffstat Filtering**: Filters the file list before generating the statistics table.

3. **Pattern Matching**: Uses glob-style pattern matching with:
   - `*` for any characters except directory separator
   - `**` for any characters including directories (recursive)
   - `?` for single character

## Limitations

- **Single Pattern Per Parameter**: Can only provide one include and one exclude pattern. For multiple patterns, ask Claude to make multiple calls or use the broadest pattern.
- **No Regex**: Uses glob patterns, not regular expressions.
- **No Brace Expansion**: Patterns like `*.{js,ts}` are not supported - use `*.js` or `*.ts` separately.

## Tips

1. **Start Broad**: Use `**/*.ext` to match files anywhere
2. **Exclude First**: Use `exclude_pattern` to remove noise (tests, configs, etc.)
3. **Combine Wisely**: Include pattern narrows down, exclude removes from that set
4. **Test First**: Use diffstat with patterns first to see what files will be included

## Examples with Claude

### Narrow Down a Large PR
```
User: "This PR is huge. Show me just the API changes"
Claude: [Uses get_pr_diffstat with include_pattern: "**/api/**"]
Claude: "The PR has 45 files total. In the API folder specifically, there are 8 files changed..."
```

### Exclude Noise
```
User: "Show me the diff but skip test files and package-lock.json"
Claude: [Uses get_pr_diff with exclude_pattern: "**/*.test.js"]
Claude: "Here's the diff excluding test files. Note: package-lock.json will appear if it changed..."
User: "Also exclude package-lock.json"
Claude: [Makes another call with exclude_pattern: "**/package-lock.json"]
```

### Focus on Specific Technology
```
User: "What TypeScript files changed?"
Claude: [Uses get_pr_diffstat with include_pattern: "**/*.ts"]
Claude: "Looking at TypeScript files only, 12 files changed: ..."
```

## Comparison: Before vs After

### Before (No Filtering)
```
User: "Show me the diff"
Result: 500KB of diff data including:
- Test files
- Config files  
- Lock files
- Source code
```

### After (With Filtering)
```
User: "Show me only the source code changes (*.js in src/)"
Claude: [include_pattern: "src/**/*.js"]
Result: 50KB of relevant diff data - just the source files you care about!
```

## Performance Benefits

- **Faster Review**: Less data to read through
- **Focused Analysis**: Claude can analyze relevant code without noise
- **Reduced Token Usage**: Smaller diffs = lower costs
- **Better Insights**: Easier to spot issues in focused code

## Advanced: Nested Patterns

```
"Show me changes in src/ but only .ts files, excluding test files"
```

Claude will use:
- `include_pattern`: `src/**/*.ts`
- `exclude_pattern`: `**/*.test.ts`

This combines both filters for maximum precision!
