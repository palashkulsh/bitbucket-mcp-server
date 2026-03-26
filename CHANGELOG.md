# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - 2026-03-25

### Added
- **File Filtering Support** for both `get_pr_diff` and `get_pr_diffstat` tools
  - `include_pattern` parameter: Only include files matching glob pattern (e.g., `**/*.js`)
  - `exclude_pattern` parameter: Exclude files matching glob pattern (e.g., `**/*.test.js`)
  - Combined filtering: Use both include and exclude patterns together
- Comprehensive filtering guide (`FILTERING_GUIDE.md`) with examples and patterns
- Glob pattern matching with support for `*`, `**`, and `?` wildcards
- Filter information displayed in tool output when patterns are applied

### Changed
- Tool descriptions updated to mention filtering capabilities
- Diffstat and diff outputs now show "Filtered" in title when patterns are applied
- Improved empty result messages when all files are filtered out

### Technical Details
- Added `matchesGlob()` helper for pattern matching
- Added `filterDiff()` helper to filter unified diff by file patterns
- Added `filterDiffstat()` helper to filter file statistics
- Pattern matching uses regex conversion for glob-style patterns

## [1.0.0] - 2026-03-17

### Added
- Initial release of Bitbucket MCP Server
- `get_pr_diff` tool for retrieving unified diffs
- `get_pr_diffstat` tool for file change statistics
- `get_pr_info` tool for PR metadata
- Support for PR URLs and direct parameters (workspace/repo/PR ID)
- Authentication via `~/.bitbucketconfigrc` or environment variables
- Comprehensive documentation and setup guides
- Claude Desktop integration support

### Fixed
- Endpoint detection bug where `/diffstat` was treated as text instead of JSON
- Table formatting for better readability
- Tool descriptions clarified (diff vs diffstat)

## [Unreleased]

### Planned
- Support for multiple include/exclude patterns
- Regex pattern support
- Batch operations on multiple PRs
- Interactive file selection
- Caching for large PRs
