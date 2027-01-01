import {
  AlertTriangle,
  CheckCircle2,
  FileText,
  Loader2,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import CopyButton from "./CopyButton.jsx";
import RequirementSection from "./RequirementSection.jsx";
import DeliverablesChecklist from "./DeliverablesChecklist.jsx";
import ClarificationQuestions from "./ClarificationQuestions.jsx";
import ProjectBrief from "./ProjectBrief.jsx";
import { formatCompleteBrief } from "../utils/formatBrief.js";

const SECTION_LINKS = [
  { label: "Confirmed", href: "#confirmed-requirements" },
  { label: "Unclear", href: "#unclear-requirements" },
  { label: "Missing", href: "#missing-decisions" },
  { label: "Deliverables", href: "#deliverables" },
  { label: "Questions", href: "#questions" },
  { label: "Project Brief", href: "#project-brief" },
];

export default function AnalysisDashboard({
  analysis,
  isAnalyzing = false,
  hasCustomInput = false,
  onOpenDemo,
  onReset,
  onToggleDeliverable,
  onAddDeliverable,
  onUpdateDeliverable,
  onDeleteDeliverable,
  onAddQuestion,
  onUpdateQuestion,
  onDeleteQuestion,
  onBriefFieldChange,
}) {
  if (isAnalyzing) {
    return (
      <div
        role="status"
        className="mt-8 rounded-2xl border border-indigo-200 bg-white p-8 text-center shadow-sm sm:p-12"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
          <Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-lg font-semibold text-slate-900">
          Analyzing client request with Gemini&hellip;
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
          Extracting confirmed requirements, quoting unclear wording verbatim,
          and flagging missing decisions without guessing.
        </p>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center sm:p-12">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
          <FileText className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-lg font-semibold text-slate-900">
          Your structured analysis dashboard will appear here
        </h3>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-500">
          Paste a client request above and click{" "}
          <strong className="font-semibold text-slate-700">
            Analyze Request
          </strong>{" "}
          to run Google Gemini analysis, or explore the layout with clearly
          labeled demonstration data.
        </p>
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={onOpenDemo}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-5 py-2.5 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Explore Demonstration Data
          </button>
        </div>
      </div>
    );
  }

  const confirmedDeliverables = analysis.deliverables.filter(
    (d) => d.confirmed
  ).length;

  const summaryMetrics = [
    {
      label: "Confirmed",
      value: analysis.confirmedRequirements.length,
      accent: "text-emerald-700 bg-emerald-50 border-emerald-200/70",
    },
    {
      label: "Unclear",
      value: analysis.unclearRequirements.length,
      accent: "text-amber-700 bg-amber-50 border-amber-200/70",
    },
    {
      label: "Missing",
      value: analysis.missingDecisions.length,
      accent: "text-rose-700 bg-rose-50 border-rose-200/70",
    },
    {
      label: "Deliverables Confirmed",
      value: `${confirmedDeliverables}/${analysis.deliverables.length}`,
      accent: "text-indigo-700 bg-indigo-50 border-indigo-200/70",
    },
    {
      label: "Questions",
      value: analysis.clarificationQuestions.length,
      accent: "text-blue-700 bg-blue-50 border-blue-200/70",
    },
  ];

  return (
    <div className="mt-8 space-y-6">
      {analysis.isDemo ? (
        <div
          role="note"
          className="rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4 shadow-sm"
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
            <div className="flex items-start gap-3">
              <AlertTriangle
                className="mt-0.5 h-5 w-5 shrink-0 text-amber-600"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-amber-900">
                  Demonstration Data &mdash; Not AI-Generated
                </p>
                <p className="mt-0.5 text-xs leading-5 text-amber-800">
                  This dashboard shows a built-in clothing brand e-commerce
                  example so you can explore the layout and interactive tools.
                  It is <strong>not</strong> an actual analysis of any custom
                  request pasted above.
                </p>
                {hasCustomInput && (
                  <p className="mt-1.5 rounded-lg border border-amber-300/80 bg-white/80 px-2.5 py-1.5 text-xs font-medium text-amber-900">
                    Your pasted text in the editor has been kept untouched and
                    has not been analyzed yet. Click Analyze Request to run
                    Google Gemini analysis.
                  </p>
                )}
              </div>
            </div>

            <span className="self-start rounded-full border border-amber-300 bg-white px-3 py-1 text-xs font-semibold text-amber-800 sm:shrink-0">
              Demo Preview
            </span>
          </div>

          {analysis.sourceRequest && (
            <div className="mt-3 rounded-xl border border-amber-200 bg-white/85 px-3.5 py-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-800">
                Demo source request used for these sample results
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-700">
                &ldquo;{analysis.sourceRequest}&rdquo;
              </p>
            </div>
          )}
        </div>
      ) : (
        <div
          role="note"
          className="rounded-2xl border border-emerald-200 bg-emerald-50/70 px-5 py-4 shadow-sm"
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-emerald-950">
                  Live AI Analysis ({(analysis.provider || "gemini").toUpperCase()}
                  {analysis.model ? ` · ${analysis.model}` : ""})
                </p>
                <p className="mt-0.5 text-xs leading-5 text-emerald-900/80">
                  Generated from your submitted client request. Review every
                  item and confirm deliverables directly with the client before
                  starting work.
                </p>
              </div>
            </div>

            <span className="self-start rounded-full border border-emerald-300 bg-white px-3 py-1 text-xs font-semibold text-emerald-700 sm:shrink-0">
              AI Result
            </span>
          </div>

          {analysis.sourceRequest && (
            <div className="mt-3 rounded-xl border border-emerald-200/80 bg-white/90 px-3.5 py-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                Original client request analyzed
              </p>
              <p className="mt-1 whitespace-pre-line text-xs leading-5 text-slate-700">
                {analysis.sourceRequest}
              </p>
            </div>
          )}
        </div>
      )}

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Analysis Results Dashboard
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Review each section, confirm deliverables, edit fields, and copy
              ready-to-send content.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <CopyButton
              variant="primary"
              label="Copy complete brief"
              copiedLabel="Brief copied"
              getText={() => formatCompleteBrief(analysis)}
            />
            <button
              type="button"
              onClick={onReset}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset workspace
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {summaryMetrics.map((metric) => (
            <div
              key={metric.label}
              className={`rounded-xl border px-3.5 py-3 ${metric.accent}`}
            >
              <p className="text-xs font-medium opacity-80">{metric.label}</p>
              <p className="mt-1 text-xl font-bold tracking-tight">
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        <nav
          aria-label="Dashboard sections"
          className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4"
        >
          {SECTION_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <RequirementSection
          id="confirmed-requirements"
          title="Confirmed Requirements"
          subtitle="Explicitly stated in the original client request."
          items={analysis.confirmedRequirements}
          tone="confirmed"
        />
        <RequirementSection
          id="unclear-requirements"
          title="Unclear Requirements"
          subtitle="Vague wording paired with exact original quotes."
          items={analysis.unclearRequirements}
          tone="unclear"
        />
      </div>

      <RequirementSection
        id="missing-decisions"
        title="Missing Decisions"
        subtitle="Important information not provided by the client."
        items={analysis.missingDecisions}
        tone="missing"
      />

      <DeliverablesChecklist
        deliverables={analysis.deliverables}
        onToggle={onToggleDeliverable}
        onAdd={onAddDeliverable}
        onUpdate={onUpdateDeliverable}
        onDelete={onDeleteDeliverable}
      />

      <ClarificationQuestions
        questions={analysis.clarificationQuestions}
        onAdd={onAddQuestion}
        onUpdate={onUpdateQuestion}
        onDelete={onDeleteQuestion}
      />

      <ProjectBrief
        brief={analysis.brief}
        onFieldChange={onBriefFieldChange}
      />
    </div>
  );
}
