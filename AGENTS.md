<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project workflow

This is the website and staff dashboards for a travel agency that tracks trips, bookings, travellers, and payments. Design and structure live in `.claude/README.md`.

The session runs on Opus as the **planner**. For any non-trivial change, use the `orchestrate` skill: plan with `plan-feature`, delegate implementation to the `frontend-engineer` and `data-engineer` subagents (Sonnet), then run `code-reviewer` and `qa-verifier` before reporting done. Standards live in the `build-ui`, `build-dashboard`, and `quality-gate` skills in `.claude/skills/`.
