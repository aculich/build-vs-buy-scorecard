import {
  Button,
  Callout,
  Card,
  CardBody,
  CardHeader,
  CollapsibleSection,
  Divider,
  Grid,
  H1,
  H2,
  Pill,
  Row,
  Select,
  Spacer,
  Stack,
  Stat,
  Text,
  TextArea,
  TextInput,
  UsageBar,
  useCanvasAction,
  useCanvasState,
  useHostTheme,
} from "cursor/canvas";

type Lean = "buy" | "neutral" | "build";
type Audience = "me" | "team";
type WorkflowKind = "workaround" | "core";

type CriterionId =
  | "job"
  | "monthlyCost"
  | "productGap"
  | "timeToValue"
  | "scale"
  | "control"
  | "roadmap"
  | "decisionTest";

type CriterionDef = {
  id: CriterionId;
  title: string;
  prompts: string[];
};

const CRITERIA: CriterionDef[] = [
  {
    id: "job",
    title: "Start with the job",
    prompts: [
      "What problem are we solving?",
      "Is it just for me, or for a team?",
      "Is this a quick workaround or a core workflow?",
    ],
  },
  {
    id: "monthlyCost",
    title: "Compare the real monthly cost",
    prompts: [
      "SaaS price per user or per team",
      "Token / API usage",
      "Hosting and infra",
      "Maintenance time",
      "Support burden when things break",
    ],
  },
  {
    id: "productGap",
    title: "Check the product gap",
    prompts: [
      "Does the existing tool already do 80–90% of what we need?",
      "Is the missing 10–20% truly important?",
      "Can we live with the constraint, or is it blocking the workflow?",
    ],
  },
  {
    id: "timeToValue",
    title: "Look at time to value",
    prompts: [
      "How long will it take to build a usable version?",
      "How long will it take to keep improving it?",
      "Is the saved time worth the build effort?",
    ],
  },
  {
    id: "scale",
    title: "Factor in scale",
    prompts: [
      "For one person, buying is often cheaper and faster",
      "For a larger team, custom build may make more sense if cost or workflow friction compounds",
    ],
  },
  {
    id: "control",
    title: "Assess control vs. convenience",
    prompts: [
      "Build if control, customization, and flexibility matter a lot",
      "Buy if reliability, speed, and lower maintenance matter more",
    ],
  },
  {
    id: "roadmap",
    title: "Check roadmap risk",
    prompts: [
      "If a vendor is likely to ship this soon, building may be wasted effort",
      "If the need is niche and unlikely to be prioritized, custom build becomes more attractive",
    ],
  },
  {
    id: "decisionTest",
    title: "Use a simple decision test",
    prompts: [
      "Buy when the tool is affordable, close enough, and likely to improve soon",
      "Build when the gap is critical, costs compound at scale, or the workflow needs deep control",
    ],
  },
];

const LEAN_OPTIONS = [
  { value: "buy", label: "Lean Buy" },
  { value: "neutral", label: "Neutral" },
  { value: "build", label: "Lean Build" },
];

const AUDIENCE_OPTIONS = [
  { value: "me", label: "Just me" },
  { value: "team", label: "Team" },
];

const WORKFLOW_OPTIONS = [
  { value: "workaround", label: "Quick workaround" },
  { value: "core", label: "Core workflow" },
];

const DEFAULT_LEANS: Record<CriterionId, Lean> = {
  job: "neutral",
  monthlyCost: "neutral",
  productGap: "neutral",
  timeToValue: "neutral",
  scale: "neutral",
  control: "neutral",
  roadmap: "neutral",
  decisionTest: "neutral",
};

const DEFAULT_NOTES: Record<CriterionId, string> = {
  job: "",
  monthlyCost: "",
  productGap: "",
  timeToValue: "",
  scale: "",
  control: "",
  roadmap: "",
  decisionTest: "",
};

function leanScore(lean: Lean): number {
  if (lean === "buy") return -1;
  if (lean === "build") return 1;
  return 0;
}

function scoreToVerdict(sum: number): {
  label: "Buy" | "Build" | "Mixed";
  tone: "success" | "warning" | "info";
  summary: string;
} {
  if (sum <= -2) {
    return {
      label: "Buy",
      tone: "success",
      summary: "Affordable, close enough, and/or likely to improve soon.",
    };
  }
  if (sum >= 2) {
    return {
      label: "Build",
      tone: "info",
      summary: "Gap is critical, costs compound, or deep control is required.",
    };
  }
  return {
    label: "Mixed",
    tone: "warning",
    summary: "Signals conflict — dig into the highest-stakes criteria before committing.",
  };
}

function leanLabel(lean: Lean): string {
  if (lean === "buy") return "Lean Buy";
  if (lean === "build") return "Lean Build";
  return "Neutral";
}

export default function BuildVsBuyScorecard() {
  const theme = useHostTheme();
  const dispatch = useCanvasAction();

  const [problem, setProblem] = useCanvasState("problem", "");
  const [asOf, setAsOf] = useCanvasState("asOf", "");
  const [audience, setAudience] = useCanvasState<Audience>("audience", "me");
  const [workflowKind, setWorkflowKind] = useCanvasState<WorkflowKind>(
    "workflowKind",
    "core",
  );
  const [leans, setLeans] = useCanvasState<Record<CriterionId, Lean>>(
    "leans",
    DEFAULT_LEANS,
  );
  const [notes, setNotes] = useCanvasState<Record<CriterionId, string>>(
    "notes",
    DEFAULT_NOTES,
  );

  const buyCount = CRITERIA.filter((c) => leans[c.id] === "buy").length;
  const buildCount = CRITERIA.filter((c) => leans[c.id] === "build").length;
  const neutralCount = CRITERIA.filter((c) => leans[c.id] === "neutral").length;
  const sum = CRITERIA.reduce((acc, c) => acc + leanScore(leans[c.id]), 0);
  const verdict = scoreToVerdict(sum);

  function setLean(id: CriterionId, value: string) {
    const lean = value as Lean;
    setLeans((prev) => ({ ...prev, [id]: lean }));
  }

  function setNote(id: CriterionId, value: string) {
    setNotes((prev) => ({ ...prev, [id]: value }));
  }

  function buildChatPrompt(): string {
    const lines: string[] = [
      "Build vs. Buy scorecard dump — please summarize and advise.",
      "",
      `Problem: ${problem.trim() || "(not set)"}`,
      `As of: ${asOf.trim() || "(not set)"}`,
      `Audience: ${audience === "me" ? "Just me" : "Team"}`,
      `Workflow: ${workflowKind === "workaround" ? "Quick workaround" : "Core workflow"}`,
      "",
      `Verdict: ${verdict.label} (score ${sum >= 0 ? "+" : ""}${sum}; Buy ${buyCount} / Neutral ${neutralCount} / Build ${buildCount})`,
      `Rationale: ${verdict.summary}`,
      "",
      "Criteria:",
    ];
    for (const c of CRITERIA) {
      const note = notes[c.id].trim();
      lines.push(
        `- ${c.title}: ${leanLabel(leans[c.id])}${note ? ` — ${note}` : ""}`,
      );
    }
    lines.push(
      "",
      "Checklist source: scorecards/build-vs-buy-scorecard.md",
    );
    return lines.join("\n");
  }

  return (
    <Stack gap={24} style={{ padding: 24, maxWidth: 880 }}>
      <Stack gap={8}>
        <Row gap={12} align="center">
          <H1 style={{ margin: 0 }}>Build vs. Buy Scorecard</H1>
          <Pill active size="md">
            {verdict.label}
          </Pill>
        </Row>
        <Text tone="secondary">
          Interactive instrument for the checklist in scorecards/build-vs-buy-scorecard.md.
          Set context, lean each dimension, then send the verdict back to chat.
          Framing inspired by Rob Shocks (Switch Dimension / Build With AI).
        </Text>
      </Stack>

      <Grid columns={4} gap={12}>
        <Stat value={verdict.label} label="Verdict" tone={verdict.tone} />
        <Stat value={String(buyCount)} label="Lean Buy" tone="success" />
        <Stat value={String(neutralCount)} label="Neutral" />
        <Stat value={String(buildCount)} label="Lean Build" tone="info" />
      </Grid>

      <UsageBar
        total={CRITERIA.length}
        topLeftLabel={`${verdict.label} · score ${sum >= 0 ? "+" : ""}${sum}`}
        topRightLabel={`${buyCount} buy · ${neutralCount} neutral · ${buildCount} build`}
        segments={[
          { id: "buy", value: buyCount, color: "green" },
          { id: "neutral", value: neutralCount, color: "gray" },
          { id: "build", value: buildCount, color: "blue" },
        ]}
      />

      <Callout tone="neutral" title="Decision test">
        Buy when the tool is affordable, close enough, and likely to improve soon.
        Build when the gap is critical, costs compound at scale, or the workflow needs deep control.
      </Callout>

      <Card>
        <CardHeader>Context</CardHeader>
        <CardBody>
          <Stack gap={12}>
            <Stack gap={4}>
              <Text weight="medium" size="small">
                What problem are we solving?
              </Text>
              <TextInput
                value={problem}
                onChange={setProblem}
                placeholder="e.g. slide deck generation from meeting notes"
              />
            </Stack>
            <Stack gap={4}>
              <Text weight="medium" size="small">
                As of (era)
              </Text>
              <TextInput
                value={asOf}
                onChange={setAsOf}
                placeholder="e.g. 2021-07 or 2026-07"
              />
            </Stack>
            <Row gap={12} align="center">
              <Stack gap={4} style={{ flex: 1 }}>
                <Text weight="medium" size="small">
                  Audience
                </Text>
                <Select
                  value={audience}
                  onChange={(v) => setAudience(v as Audience)}
                  options={AUDIENCE_OPTIONS}
                />
              </Stack>
              <Stack gap={4} style={{ flex: 1 }}>
                <Text weight="medium" size="small">
                  Workflow kind
                </Text>
                <Select
                  value={workflowKind}
                  onChange={(v) => setWorkflowKind(v as WorkflowKind)}
                  options={WORKFLOW_OPTIONS}
                />
              </Stack>
            </Row>
          </Stack>
        </CardBody>
      </Card>

      <Stack gap={8}>
        <H2>Criteria</H2>
        <Text tone="secondary" size="small">
          For each dimension, lean Buy (−1), Neutral (0), or Build (+1). Sum ≤ −2 → Buy; ≥ +2 → Build; else Mixed.
        </Text>
        <Stack gap={4}>
          {CRITERIA.map((criterion, index) => (
            <div key={criterion.id}>
              <CollapsibleSection
                title={criterion.title}
                defaultOpen={index === 0}
                trailing={
                  <Text size="small" tone="tertiary">
                    {leanLabel(leans[criterion.id])}
                  </Text>
                }
              >
                <Stack gap={10} style={{ paddingBottom: 8 }}>
                  <Stack gap={2}>
                    {criterion.prompts.map((p) => (
                      <div key={p}>
                        <Text size="small" tone="secondary">
                          · {p}
                        </Text>
                      </div>
                    ))}
                  </Stack>
                  <Select
                    value={leans[criterion.id]}
                    onChange={(v) => setLean(criterion.id, v)}
                    options={LEAN_OPTIONS}
                  />
                  <TextArea
                    value={notes[criterion.id]}
                    onChange={(v) => setNote(criterion.id, v)}
                    placeholder="Notes for this dimension…"
                    rows={2}
                  />
                </Stack>
              </CollapsibleSection>
            </div>
          ))}
        </Stack>
      </Stack>

      <Divider />

      <Stack gap={8}>
        <H2>Actions</H2>
        <Row gap={8} align="center">
          <Button
            variant="primary"
            onClick={() =>
              dispatch({
                type: "newComposerChat",
                userPrompt: buildChatPrompt(),
              })
            }
          >
            Send verdict to chat
          </Button>
          <Button
            variant="secondary"
            onClick={() =>
              dispatch({
                type: "openFile",
                path: "scorecards/build-vs-buy-scorecard.md",
              })
            }
          >
            Open checklist
          </Button>
          <Spacer />
          <Text size="small" tone="tertiary">
            State persists across reloads
          </Text>
        </Row>
        <Text size="small" tone="tertiary" style={{ color: theme.text.tertiary }}>
          Source: scorecards/build-vs-buy-scorecard.md · scoring is local lean sum, not a forecast
        </Text>
      </Stack>
    </Stack>
  );
}
