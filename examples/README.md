# Worked examples (2021 → 2026)

Same job, two eras. Each scenario fills the [Build vs. Buy scorecard](../scorecards/build-vs-buy-scorecard.md) **as of July 2021** and again **as of July 2026**, so you can see which criteria flipped when AI coding changed the economics.

These are **illustrative leans** grounded in public posts — not audits of anyone’s P&L. Replay them in the Canvas by setting **As of**, context fields, and each criterion lean.

## Verdict matrix

![2021 → 2026 verdict matrix](media/verdict-matrix.png)

*Illustrative Canvas-style snapshots of the worked fills (not live IDE captures).*

| Scenario | July 2021 | July 2026 | Pattern |
|----------|-----------|-----------|---------|
| [01 Landing / lead-capture pages](01-landing-pages/) | **Buy** | **Build** | Flip |
| [02 SEO API-wrapper UIs](02-seo-api-wrappers/) | **Buy** | **Build** | Flip |
| [03 Legal / service-delivery ops](03-legal-ops-platform/) | **Buy** | **Buy** | Stay buy |

```mermaid
flowchart LR
  subgraph flip [Flip Buy to Build]
    LP21[Landing pages 2021 Buy]
    LP26[Landing pages 2026 Build]
    SEO21[SEO API UI 2021 Buy]
    SEO26[SEO API UI 2026 Build]
    LP21 --> LP26
    SEO21 --> SEO26
  end
  subgraph stay [Stay Buy]
    Legal21[Legal ops 2021 Buy]
    Legal26[Legal ops 2026 Buy]
    Legal21 --> Legal26
  end
```

## How to use with the Canvas

1. Open [`canvases/build-vs-buy-scorecard.canvas.tsx`](../canvases/build-vs-buy-scorecard.canvas.tsx) in Cursor’s managed canvases folder.
2. Set **As of** to `2021-07` or `2026-07`.
3. Copy problem / audience / workflow from the scenario’s `scenario.md`.
4. Set each lean to match `scorecard-YYYY-MM.md`.
5. Use **Send verdict to chat** to dump and compare eras.

Or ask the agent: *Run the build-vs-buy scorecard for [scenario] as of July 2021, then again as of July 2026.*

## Template

Blank fill: [`_template.md`](_template.md).

## Regenerate snapshots

Canvas-style PNGs are produced from the filled scorecards (HTML twin + Playwright):

```bash
# from repo root (once): uv venv .venv-snapshots && uv pip install --python .venv-snapshots/bin/python playwright
# .venv-snapshots/bin/python -m playwright install chromium
.venv-snapshots/bin/python scripts/render_scorecard_snapshots.py
```

Outputs land under `examples/*/media/` and `examples/media/verdict-matrix.png`.

## Related research

Parallel-cli search exports (community repo):

- `docs/research/parallel-search/build-vs-buy-ai-economics.json`
- `docs/research/parallel-search/build-vs-buy-case-studies.json`

## Callout: internal undifferentiated tools

Beyond these three pairs, 2025–2026 reporting often describes companies **building internal tools** with AI coding that they would previously have bought as SaaS ([Business Insider](https://www.businessinsider.com/ai-coding-tools-buy-versus-build-software-saas-netlify-bolt-2025-6), [Retool 2026 report](https://retool.com/blog/ai-build-vs-buy-report-2026)). That is the same pattern as scenarios 01–02: non-differentiating wrappers get cheaper to own; differentiated / regulated / SLA-heavy domains (scenario 03) often stay Buy.
