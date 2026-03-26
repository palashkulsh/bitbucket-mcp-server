# Example: Using Bitbucket MCP Server with Claude

## Example 1: Get Diff for a PR

**User:** Show me the diff for https://bitbucket.org/myworkspace/backend-api/pull-requests/245

**Claude will:**
1. Use the `get_pr_diff` tool
2. Parse the URL to extract: workspace=myworkspace, repo=backend-api, PR=245
3. Fetch the unified diff from Bitbucket API
4. Display the diff with proper formatting

**Example Output:**
```
# Pull Request Diff

**Workspace:** myworkspace
**Repository:** backend-api
**PR #:** 245

---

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

---

## Example 2: Get File Statistics

**User:** What files changed in https://bitbucket.org/myworkspace/backend-api/pull-requests/245?

**Claude will:**
1. Use the `get_pr_diffstat` tool
2. Fetch file change statistics
3. Present a formatted summary

**Example Output:**
```
# Pull Request Diffstat

**Workspace:** myworkspace
**Repository:** backend-api
**PR #:** 245

## File Changes

### api/users.js
- **Status:** modified
- **Lines Added:** +3
- **Lines Removed:** -2
- **Total Changes:** 5

### api/auth.js
- **Status:** modified
- **Lines Added:** +15
- **Lines Removed:** -8
- **Total Changes:** 23

### tests/users.test.js
- **Status:** added
- **Lines Added:** +45
- **Lines Removed:** -0
- **Total Changes:** 45

---

**Total Summary:**
- Files Changed: 3
- Total Lines Added: +63
- Total Lines Removed: -10
- Net Change: +53
```

---

## Example 3: Get PR Information

**User:** Tell me about PR https://bitbucket.org/myworkspace/backend-api/pull-requests/245

**Claude will:**
1. Use the `get_pr_info` tool
2. Fetch detailed PR metadata
3. Present comprehensive information

**Example Output:**
```
# Pull Request Information

**Title:** Add role-based authentication
**State:** OPEN
**Author:** John Doe (@johndoe)
**Created:** 3/17/2026, 10:30:00 AM
**Updated:** 3/17/2026, 2:45:00 PM

## Branches
- **Source:** feature/role-auth
- **Destination:** main

## Description

This PR adds role-based authentication to the user management system:
- Added role field to users table
- Updated createUser function to accept role parameter
- Added middleware for role checking
- Comprehensive test coverage

## Reviewers
- ✅ Jane Smith
- ⏳ Bob Johnson

## Participants
- John Doe (author)
- Jane Smith (reviewer)
- Bob Johnson (reviewer)

## Links
- **PR URL:** https://bitbucket.org/myworkspace/backend-api/pull-requests/245
- **API URL:** https://api.bitbucket.org/2.0/repositories/myworkspace/backend-api/pullrequests/245
```

---

## Example 4: Using Direct Parameters

**User:** Show me the diffstat for workspace "myworkspace", repo "backend-api", PR 245

**Claude will:**
1. Use the `get_pr_diffstat` tool with direct parameters
2. Fetch and display the statistics
3. Same output as Example 2

---

## Example 5: Combined Analysis

**User:** Analyze this PR: https://bitbucket.org/myworkspace/backend-api/pull-requests/245

**Claude might:**
1. First use `get_pr_info` to understand what the PR is about
2. Then use `get_pr_diffstat` to see the scope of changes
3. Optionally use `get_pr_diff` to examine specific changes
4. Provide a comprehensive analysis

**Example Response:**
```
I've analyzed PR #245 "Add role-based authentication". Here's my analysis:

**Overview:**
This PR introduces role-based authentication to the user management system. 
It's currently OPEN and waiting for approval from Bob Johnson.

**Scope of Changes:**
- 3 files modified/added
- 63 lines added, 10 removed (net +53 lines)
- Main changes in api/users.js and api/auth.js
- Good test coverage with new tests/users.test.js

**Key Changes:**
1. Modified `createUser()` to accept a role parameter
2. Updated database queries to include role field
3. Added comprehensive test suite

**Status:**
- Author: John Doe
- 1 of 2 reviewers approved (Jane Smith ✅)
- Waiting on Bob Johnson

**Recommendation:**
The changes look well-structured with good test coverage. The PR is small 
and focused on a single feature (role-based auth). Once Bob Johnson 
approves, this should be safe to merge.
```

---

## Tips for Using with Claude

1. **Be specific about what you need:**
   - "Show me the diff" → Gets full diff
   - "What files changed" → Gets diffstat
   - "Tell me about" → Gets PR info

2. **Use full PR URLs** for easiest usage:
   ```
   https://bitbucket.org/workspace/repo/pull-requests/123
   ```

3. **Ask follow-up questions:**
   - "What's the largest change in that PR?"
   - "Are there any test files in those changes?"
   - "Summarize the changes in api/users.js"

4. **Combine with Claude's analysis:**
   - "Review this PR and tell me if it looks good"
   - "What potential issues do you see in this diff?"
   - "Does this PR have adequate test coverage?"
