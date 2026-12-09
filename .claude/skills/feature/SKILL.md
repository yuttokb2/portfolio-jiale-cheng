---
name: feature
description: Full agentic loop for a non-trivial change in this portfolio — spec, plan, build, verify, review, distill. Use when the user says /feature, "new feature", "implement X", or asks for any change touching more than one file or the database.
---

# /feature <idea>

Run the phases in order. Gates marked ⛔ wait for the user.

## 1. Spec
- Copy `specs/_template.md` → `specs/<YYYY-MM-DD>-<slug>.md`. Fill it from the idea + a quick read of the relevant code.
- Max ~1 page. Every acceptance criterion must be checkable by the `verifier` agent.
- Ask at most 3 questions, only for decisions you can't default.
- ⛔ Show the spec, wait for "ok" / edits. Set `Status: approved`.

## 2. Plan
- List files to touch and the change in each, smallest diff first. Prefer editing over new files; no new deps unless the spec needs it.
- Trivial plan (≤2 files) → go straight to build. Otherwise ⛔ wait for approval.

## 3. Build
- Implement. Follow `CLAUDE.md` rules.
- The Stop hook runs `check + build` automatically; if it blocks, fix the errors it reports.

## 4. Verify
- Launch the `verifier` agent with the spec path. FAIL → fix → re-verify. Max 2 rounds, then stop and report.

## 5. Review
- Launch the `reviewer` agent with only the spec path (not your reasoning).
- Fix every BLOCKER. List SHOULD/NIT to the user; fix only what they pick.

## 6. Distill
- Spec → `Status: done`, tick the criteria.
- Anything you or the user corrected twice → propose one line for `CLAUDE.md` (or a new skill). Don't add it without asking.
- Propose a commit message (conventional commits). Don't commit unless asked.

Final report: spec path, verifier verdict, reviewer blockers fixed, manual checks pending.
