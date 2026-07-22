# Build vs. Buy Scorecard

An interactive [Cursor Canvas](https://cursor.com/blog/canvas) + agent skill for deciding whether to **buy** a tool or **build** your own.

Lean each of eight criteria (Buy / Neutral / Build), get a live verdict, then dump the filled scorecard back into chat.

**Idea credit:** [Rob Shocks](https://www.youtube.com/@RobShocks) ([Switch Dimension](https://www.switchdimension.com/) / [Build With AI](https://hub.switchdimension.com/live/weekly-meetup-build-with-ai) community). This interactive Canvas packages the build-vs-buy framing Rob shared with the community; implementation is separate.

![Build vs. Buy Scorecard Canvas](docs/screenshot.png)

## What’s included

| Path | Role |
|------|------|
| [`canvases/build-vs-buy-scorecard.canvas.tsx`](canvases/build-vs-buy-scorecard.canvas.tsx) | Interactive UI (Cursor Canvas) |
| [`scorecards/build-vs-buy-scorecard.md`](scorecards/build-vs-buy-scorecard.md) | Human-editable checklist |
| [`skills/build-vs-buy-scorecard/SKILL.md`](skills/build-vs-buy-scorecard/SKILL.md) | Agent skill to open and run the scorecard |
| [`examples/`](examples/) | Worked 2021→2026 scorecard exemplars |

## Quick start

### 1. Copy the Canvas into Cursor

Cursor only loads canvases from its managed folder (not from arbitrary repo paths):

```bash
# Replace <workspace> with your Cursor project folder name under ~/.cursor/projects/
mkdir -p ~/.cursor/projects/<workspace>/canvases
cp canvases/build-vs-buy-scorecard.canvas.tsx \
  ~/.cursor/projects/<workspace>/canvases/
```

Example for a project at `~/projects/my-app`:

```bash
cp canvases/build-vs-buy-scorecard.canvas.tsx \
  ~/.cursor/projects/Users-$(whoami)-projects-my-app/canvases/
```

Open the `.canvas.tsx` file in Cursor and use **Open Canvas** (or click the canvas tab) to run it beside chat.

### 2. Optional: checklist + skill in your workspace

```bash
# From this repo, into your project root:
mkdir -p scorecards skills
cp scorecards/build-vs-buy-scorecard.md your-project/scorecards/
cp -R skills/build-vs-buy-scorecard your-project/skills/
```

Then ask the agent:

> Run the build-vs-buy scorecard for [tool / workflow]

Or open the Canvas and fill it yourself.

## How scoring works

| Lean | Points |
|------|--------|
| Lean Buy | −1 |
| Neutral | 0 |
| Lean Build | +1 |

Sum across all eight criteria:

- **≤ −2** → **Buy**
- **≥ +2** → **Build**
- Otherwise → **Mixed**

**Decision test:** Buy when the tool is affordable, close enough, and likely to improve soon. Build when the gap is critical, costs compound at scale, or the workflow needs deep control.

## Worked examples (2021 → 2026)

Same job scored twice — **as of July 2021** and **as of July 2026** — to show how AI coding shifts the economics.

![2021 → 2026 verdict matrix](examples/media/verdict-matrix.png)

| Scenario | 2021 | 2026 |
|----------|------|------|
| Landing / lead-capture pages | Buy | Build |
| SEO API-wrapper UIs | Buy | Build |
| Legal / service-delivery ops | Buy | Buy |

See [`examples/README.md`](examples/README.md) for filled scorecards, Canvas-style snapshot images, sources, and how to replay them in the Canvas.

## Canvas features

- Context: problem, **as of** (era), audience (me / team), workaround vs core
- Eight collapsible criteria with lean select + notes
- Live verdict, stats, and usage bar
- **Send verdict to chat** — opens a new composer with the filled dump
- **Open checklist** — opens `scorecards/build-vs-buy-scorecard.md`
- Persistent state via `useCanvasState` (survives reloads)

## Requirements

- [Cursor](https://cursor.com) with Canvas support
- No npm install — Canvas imports only from `cursor/canvas`

## Canvas vs inline chat widgets

This ships as a **side-panel Canvas**, not an MCP App iframe inside chat (the Zoom meeting-recap pattern). Skills cannot render chat iframes by themselves; that needs an MCP server with `text/html;profile=mcp-app` resources. The Canvas path is the simplest reliable way to get an interactive scorecard today.

## License

MIT
