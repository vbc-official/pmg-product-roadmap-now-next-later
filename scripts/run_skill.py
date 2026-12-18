#!/usr/bin/env python3
"""Python runner and input validator for pmg-product-roadmap-now-next-later."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "257",
  "slug": "pmg-product-roadmap-now-next-later",
  "title": "Outcome-Driven Now-Next-Later Product Roadmaps",
  "description": "Builds outcome-driven Now-Next-Later product roadmaps that communicate strategic intent, customer problems, and confidence horizons without trapping teams in brittle long-term Gantt date promises.",
  "category": "Product Management & Agile",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Company / Product Objectives (OKRs)",
      "detail": "Top 2 to 4 strategic goals and target metrics for the upcoming 2 to 4 quarters."
    },
    {
      "field": "Prioritized Initiatives & Discovery Queue",
      "detail": "Committed sprint/quarter work, upcoming discovery topics, and longer-term strategic bets."
    },
    {
      "field": "Audience & Cadence",
      "detail": "Primary readers (leadership, GTM, customers) and how often the roadmap is refreshed."
    },
    {
      "field": "Dependencies & Hard Deadlines",
      "detail": "True external commitments (regulatory dates, major conferences, partner launches) that constrain timing."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Anchor Horizons to Confidence Levels",
      "actions": [
        "Define clear boundaries: Now (current cycle/quarter, committed), Next (1-2 quarters out, in discovery), Later (strategic horizon, directional).",
        "State what level of commitment each column carries so sales and leadership do not treat 'Later' as a promise."
      ]
    },
    {
      "stepTitle": "Frame Every Card as Problem + Outcome",
      "actions": [
        "Title each roadmap item by the user problem or capability outcome (e.g., 'Cut team onboarding from 5 days to 1 hour') rather than 'Build Wizard v2'.",
        "Tag each card with its parent OKR, target persona, and current stage (Discovery, Scoping, Delivery, Measuring)."
      ]
    },
    {
      "stepTitle": "Map Dependencies and Capacity Balance",
      "actions": [
        "Highlight cross-team dependencies and true external deadlines in the 'Now' and 'Next' columns.",
        "Check portfolio balance across Growth, Retention, Core Platform/Tech Debt, and Strategic Bets."
      ]
    },
    {
      "stepTitle": "Create Audience-Specific Views",
      "actions": [
        "Maintain one source of truth with an internal detailed view (with risks and metrics) and a clean external/GTM view (omitting speculative dates).",
        "Include a 'Recently Shipped & Measured' column to close the feedback loop on past bets."
      ]
    },
    {
      "stepTitle": "Establish a Monthly Review Rhythm",
      "actions": [
        "Review 'Now' progress and metric outcomes monthly; promote validated 'Next' items only after discovery de-risking.",
        "Archive or explicitly kill stale 'Later' items that no longer align with strategy."
      ]
    }
  ],
  "rules": [
    "Horizon Detail Rule: 'Now' items have PRDs/tickets; 'Next' items have problem briefs; 'Later' items have 2-sentence hypotheses.",
    "No Unvalidated Dates: External roadmaps must never show exact launch dates for items still in Discovery.",
    "Outcome Tagging: 100% of roadmap cards must link to a measurable objective or explicitly designated platform/compliance mandate.",
    "Capacity Realism: Limit 'Now' WIP to what teams can realistically finish and measure within the current cycle."
  ],
  "pitfalls": [
    "Putting 40 tiny features into a Now-Next-Later board, turning it into a cluttered Jira dump.",
    "Treating 'Next' as a dumping ground for every stakeholder request just to avoid saying no.",
    "Never updating the roadmap after launch, leaving 'Now' items stale and losing stakeholder trust.",
    "Hiding tech debt and platform reliability work instead of framing its customer impact (latency, uptime, velocity)."
  ],
  "checklist": [
    "Outcome-driven Now-Next-Later roadmap organized by strategic themes and OKRs.",
    "Roadmap card template with Problem, Target Outcome, Stage, and Confidence level.",
    "Portfolio balance breakdown (Feature Growth vs. Retention vs. Platform Health).",
    "Internal vs. GTM communication guidelines and monthly refresh cadence."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
