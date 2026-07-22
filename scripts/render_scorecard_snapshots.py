#!/usr/bin/env python3
"""Render Canvas-style PNG snapshots from worked-example scorecard markdown."""

from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TEMPLATE = Path(__file__).resolve().parent / "scorecard_snapshot.html"
MATRIX_TEMPLATE = Path(__file__).resolve().parent / "verdict_matrix.html"

CRITERION_TITLES = [
    "Start with the job",
    "Compare the real monthly cost",
    "Check the product gap",
    "Look at time to value",
    "Factor in scale",
    "Assess control vs. convenience",
    "Check roadmap risk",
    "Use a simple decision test",
]

SCENARIOS = [
    {
        "id": "01-landing-pages",
        "title": "Landing / lead-capture pages",
        "pattern": "Flip",
    },
    {
        "id": "02-seo-api-wrappers",
        "title": "SEO API-wrapper UIs",
        "pattern": "Flip",
    },
    {
        "id": "03-legal-ops-platform",
        "title": "Legal / service-delivery ops",
        "pattern": "Stay buy",
    },
]


def parse_meta(md: str) -> dict[str, str]:
    meta: dict[str, str] = {}
    for key in (
        "asOf",
        "persona",
        "problem",
        "audience",
        "workflowKind",
        "score",
        "verdict",
    ):
        m = re.search(rf"\|\s*\*\*{key}\*\*\s*\|\s*(.+?)\s*\|", md)
        if m:
            meta[key] = m.group(1).strip()
    return meta


def parse_criteria(md: str) -> list[dict[str, str]]:
    criteria: list[dict[str, str]] = []
    for title in CRITERION_TITLES:
        # Match section heading containing the title, then first lean line
        pat = re.compile(
            rf"###\s+\d+\.\s+{re.escape(title)}\s*\n\n- \*\*lean:\*\*\s*(\w+)",
            re.MULTILINE,
        )
        m = pat.search(md)
        if not m:
            raise ValueError(f"Missing lean for criterion: {title}")
        criteria.append({"title": title, "lean": m.group(1).strip().lower()})
    return criteria


def normalize_score(raw: str) -> int:
    cleaned = raw.replace("−", "-").replace("+", "").strip()
    return int(cleaned)


def audience_label(raw: str) -> str:
    return "Just me" if raw.strip().lower() == "me" else "Team"


def workflow_label(raw: str) -> str:
    return (
        "Quick workaround"
        if raw.strip().lower() == "workaround"
        else "Core workflow"
    )


def lean_label(lean: str) -> str:
    if lean == "buy":
        return "Lean Buy"
    if lean == "build":
        return "Lean Build"
    return "Neutral"


def scorecard_to_data(md_path: Path, scenario_title: str) -> dict:
    md = md_path.read_text(encoding="utf-8")
    meta = parse_meta(md)
    criteria = parse_criteria(md)
    leans = [c["lean"] for c in criteria]
    buy = leans.count("buy")
    neu = leans.count("neutral")
    build = leans.count("build")
    score = normalize_score(meta["score"])
    data = {
        "scenarioTitle": scenario_title,
        "asOf": meta["asOf"],
        "problem": meta["problem"],
        "audience": audience_label(meta["audience"]),
        "workflowKind": workflow_label(meta["workflowKind"]),
        "verdict": meta["verdict"],
        "score": score,
        "buyCount": buy,
        "neutralCount": neu,
        "buildCount": build,
        "criteria": criteria,
    }
    # Companion JSON for debugging / reuse
    json_path = md_path.with_name(md_path.stem + ".snapshot.json")
    json_path.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
    return data


def render_scorecard(page, data: dict, out_png: Path) -> None:
    page.goto(TEMPLATE.as_uri())
    page.evaluate("(data) => window.renderSnapshot(data)", data)
    out_png.parent.mkdir(parents=True, exist_ok=True)
    page.locator("#card").screenshot(path=str(out_png), type="png")
    print(f"Wrote {out_png.relative_to(ROOT)}")


def render_matrix(page, rows: list[dict], out_png: Path) -> None:
    page.goto(MATRIX_TEMPLATE.as_uri())
    page.evaluate("(rows) => window.renderMatrix(rows)", rows)
    out_png.parent.mkdir(parents=True, exist_ok=True)
    page.locator("#matrix").screenshot(path=str(out_png), type="png")
    print(f"Wrote {out_png.relative_to(ROOT)}")


def main() -> None:
    from playwright.sync_api import sync_playwright

    matrix_rows: list[dict] = []

    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 920, "height": 1400}, device_scale_factor=2)

        for scenario in SCENARIOS:
            folder = ROOT / "examples" / scenario["id"]
            path_2021 = folder / "scorecard-2021-07.md"
            path_2026 = folder / "scorecard-2026-07.md"
            data_2021 = scorecard_to_data(path_2021, scenario["title"])
            data_2026 = scorecard_to_data(path_2026, scenario["title"])
            render_scorecard(page, data_2021, folder / "media" / "scorecard-2021-07.png")
            render_scorecard(page, data_2026, folder / "media" / "scorecard-2026-07.png")
            matrix_rows.append(
                {
                    "title": scenario["title"],
                    "pattern": scenario["pattern"],
                    "v2021": data_2021["verdict"],
                    "s2021": data_2021["score"],
                    "v2026": data_2026["verdict"],
                    "s2026": data_2026["score"],
                }
            )

        render_matrix(page, matrix_rows, ROOT / "examples" / "media" / "verdict-matrix.png")
        browser.close()


if __name__ == "__main__":
    main()
