---
name: review-comments
description: Review the comments in a diff or files, delete useless ones, move decision records to docs/decisions, and open issues for excuses.
---

1. Scope: use the arguments if given, otherwise the diff against `main`
   including the working tree.
2. Spawn the `comment-reviewer` agent with that scope.
3. Check its report. Reject findings outside the scope, Keeps without a listed
   reason, and invented claims.
4. Apply:
   - Delete Tautology and Stale comments.
   - For each Decision record, write the ADR in `docs/decisions/` with the next
     free number and add the pointer comment.
   - For each Excuse, open one labeled issue following the CLAUDE.md Issues
     rules, then delete the comment.
5. Report the counts and the list of issues and ADRs.

Inside Taskrabbit, the commander opens the issues and a worker makes the file
edits.
