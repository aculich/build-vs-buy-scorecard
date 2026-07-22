---
name: build-vs-buy-scorecard
description: >-
  Run the interactive Build vs. Buy scorecard Canvas for weighing buy vs custom
  build. Use when the user asks to score build-vs-buy, run the scorecard, weigh
  SaaS vs build, or decide whether to buy or build a tool/workflow.
---

# Build vs. Buy Scorecard

Interactive instrument for the checklist at `scorecards/build-vs-buy-scorecard.md`.

**Idea credit:** [Rob Shocks](https://www.youtube.com/@RobShocks) — [Switch Dimension / Build With AI](https://hub.switchdimension.com/live/weekly-meetup-build-with-ai).

## When to use

- User asks to run / open the build-vs-buy scorecard
- User is weighing buy vs build for a tool, SaaS, or workflow
- User wants a structured lean (Buy / Mixed / Build) before committing effort
- User wants a **time-travel** comparison (e.g. same job as of 2021 vs 2026) — use `examples/` fills and set Canvas **As of**

Do **not** use for generic architecture debates with no concrete job-to-be-done, or when the deliverable is already decided.

## Paths

| Role | Path |
|------|------|
| Checklist (source of truth) | `scorecards/build-vs-buy-scorecard.md` |
| Canvas template (in this repo) | `canvases/build-vs-buy-scorecard.canvas.tsx` |
| Live Canvas (Cursor managed dir) | `~/.cursor/projects/<workspace>/canvases/build-vs-buy-scorecard.canvas.tsx` |
| Worked examples (2021→2026) | `examples/` |

Copy the canvas template into the managed `canvases/` folder for the current workspace before opening it. Resolve `<workspace>` from `~/.cursor/projects/` (folder names look like `Users-<user>-projects-<repo>`).

## Instructions

1. **Ensure the canvas exists** in the workspace’s managed canvases directory (copy from this repo’s `canvases/` if missing). Link the live `.canvas.tsx` in chat so the user can open it beside the chat.
2. **Prefill context** when known: problem, **as of** (e.g. `2021-07` / `2026-07`), audience (me vs team), workaround vs core. Prefer letting the user fill fields in the UI (`useCanvasState` persists); only reset defaults if asked.
3. For era comparisons, load leans from `examples/<scenario>/scorecard-YYYY-MM.md` (or propose them), set **As of**, then dump or summarize; repeat for the other era.
4. **Propose leans** for the eight criteria when the user wants agent help — map each to Lean Buy / Neutral / Lean Build with a one-line note.
5. **Summarize the verdict in chat** after leans are set (Buy if score ≤ −2, Build if ≥ +2, else Mixed). Offer to refine weak or conflicting dimensions.
6. **Point at the markdown checklist** as the human-editable source of prompts; the Canvas is the interactive instrument.

## Scoring (matches the Canvas)

- Lean Buy = −1, Neutral = 0, Lean Build = +1 per criterion
- Sum ≤ −2 → **Buy**; ≥ +2 → **Build**; else **Mixed**
- Decision test: Buy when affordable, close enough, likely to improve soon; Build when the gap is critical, costs compound, or deep control is required
- **As of** is context only — it does not change the scoring formula; it changes how leans are justified

## Out of scope

- Do not build an MCP Apps / inline-chat iframe for this unless the user explicitly asks
- Do not replace the markdown checklist with the canvas alone
