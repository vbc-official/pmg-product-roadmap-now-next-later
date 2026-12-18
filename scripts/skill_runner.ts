import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
