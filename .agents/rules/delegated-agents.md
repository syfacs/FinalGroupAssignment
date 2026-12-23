---
trigger: model_decision
description: Invoke when delegating agents (includes /swarm and /teamwork) to assign builder and auditor roles and enforce the build-audit handoff workflow.
---

# Delegated Agents

Use these two roles when delegating work via `invoke_subagent`, `/swarm`, or `/teamwork`.

Delegated agents automatically discover `AGENTS.md` (root and subfolder) for project conventions, ownership, theme tokens, and API references — do not duplicate those details in briefs or skills. Because fresh workers start without conversation history, include exact task scope, owned paths, branch target, and acceptance criteria in every brief.

## Roles

| Role | Access | Skill | Responsibility |
| --- | --- | --- | --- |
| `builder` | Read/Write | `.agents/skills/builder/SKILL.md` | Implement scoped changes, run stack build & hygiene checks, and hand off for audit. |
| `auditor` | Read-only | `.agents/skills/auditor/SKILL.md` | Independently review changes against requirements, correctness, security, and `AGENTS.md`; approve or block. |

Require each delegated agent to read its role's `SKILL.md` before starting work.

## Ownership & Workspace Isolation

- Assign **disjoint file or folder ownership** to every builder so two builders never edit the same file concurrently.
- Run parallel builders that edit or build at the same time in isolated workspaces (`workspace: "share"` in `/swarm`, or `share`/`branch` for subagents).
- Keep auditors on read-only default `workspace: "inherit"` and do not grant them write tasks; auditors report findings and builders apply fixes.
- If a model is overloaded, pause rather than falling back to a weaker model.

## Handoff Workflow

1. **Assign**: Coordinator briefs `builder` with scope, owned files, acceptance criteria, and any unmerged branch constraints.
2. **Build & Self-Verify**: `builder` implements the change, runs the stack's build command (e.g. `dotnet build`, `ionic build`, or `npm run build`), checks `git status` / `git diff --stat`, and posts a concise handoff summary.
3. **Audit**: Coordinator assigns `auditor` to review the builder's actual diff and verification evidence (never rely on summaries alone).
4. **Fix Loop**: If `auditor` returns `BLOCK`, `builder` fixes every blocker, re-runs build verification, and replies per finding. `auditor` re-verifies until `APPROVE`.
5. **Integrate**: Only integrate or open a PR after `auditor` returns `APPROVE` and builds pass.
