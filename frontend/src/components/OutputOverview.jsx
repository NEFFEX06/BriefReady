import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  HelpCircle,
  MessageSquareQuote,
  ShieldAlert,
} from "lucide-react";

const OUTPUT_CARDS = [
  {
    title: "Confirmed Requirements",
    description:
      "Only requirements explicitly stated by the client, grounded in direct evidence from their message.",
    icon: CheckCircle2,
    iconStyle: "bg-emerald-50 text-emerald-600 border-emerald-200/70",
  },
  {
    title: "Unclear Requirements",
    description:
      "Ambiguous or underspecified details that sound like scope items but need concrete definition.",
    icon: AlertTriangle,
    iconStyle: "bg-amber-50 text-amber-600 border-amber-200/70",
  },
  {
    title: "Missing Requirements",
    description:
      "Critical gaps such as timeline, budget, users, integrations, or acceptance criteria left unmentioned.",
    icon: HelpCircle,
    iconStyle: "bg-rose-50 text-rose-600 border-rose-200/70",
  },
  {
    title: "Questions for the Client",
    description:
      "Ready-to-send clarifying questions grouped clearly so you can resolve gaps in one reply.",
    icon: MessageSquareQuote,
    iconStyle: "bg-blue-50 text-blue-600 border-blue-200/70",
  },
  {
    title: "Structured Project Brief",
    description:
      "A clean, shareable summary covering overview, goals, deliverables, constraints, timeline, and budget.",
    icon: FileText,
    iconStyle: "bg-indigo-50 text-indigo-600 border-indigo-200/70",
  },
  {
    title: "Confirmation Checklist",
    description:
      "An actionable sign-off checklist where every unverified item stays unchecked until confirmed.",
    icon: ClipboardCheck,
    iconStyle: "bg-sky-50 text-sky-600 border-sky-200/70",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Paste Raw Request",
    description:
      "Drop in an unstructured email, message, or call note directly from your client.",
  },
  {
    step: "02",
    title: "Separate Facts from Gaps",
    description:
      "Classify every detail into confirmed, unclear, or missing without fabricating scope.",
  },
  {
    step: "03",
    title: "Confirm & Ship the Brief",
    description:
      "Share targeted follow-up questions and finalize the structured brief after sign-off.",
  },
];

export default function OutputOverview() {
  return (
    <>
      <section
        id="outputs"
        className="border-t border-slate-100 bg-slate-50/70 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
              Structured Outputs
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Everything your team needs before kickoff
            </h2>
            <p className="mt-4 text-base text-slate-600">
              Every analyzed request will map cleanly into six transparent
              sections designed for product teams, agencies, and freelancers.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {OUTPUT_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.title}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md hover:shadow-slate-900/5"
                >
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${card.iconStyle}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-slate-900">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {card.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Workflow
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              From messy notes to aligned scope
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-sm font-bold text-indigo-600">
                  {item.step}
                </span>
                <h3 className="mt-4 text-base font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div
            id="principle"
            className="mt-14 rounded-2xl border border-indigo-200/70 bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6 shadow-sm sm:p-8"
          >
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm shadow-indigo-600/20">
                <ShieldAlert className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Never treat assumptions as confirmed information.
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  This core guardrail is built into both BriefReady&rsquo;s
                  Pydantic data models and future prompt architecture. Any item
                  not explicitly verified remains unchecked until the client
                  confirms it.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
