import {
  ClipboardCheck,
  CopyCheck,
  FilePenLine,
  ListFilter,
  MessageSquareQuote,
  SearchX,
  ShieldAlert,
} from "lucide-react";

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Paste the client request.",
    description:
      "Drop in an unstructured email, chat message, or call summary exactly as your client sent it.",
  },
  {
    step: "02",
    title: "Review unclear and missing requirements.",
    description:
      "Separate confirmed facts from ambiguous phrasing and unstated decisions before scoping begins.",
  },
  {
    step: "03",
    title: "Create a structured project brief.",
    description:
      "Edit details inline, finalize your checklist and client questions, and copy an export-ready brief.",
  },
];

const FEATURES = [
  {
    title: "Requirement extraction",
    description:
      "Isolates explicitly stated requirements so you know what is genuinely agreed upon from day one.",
    icon: ListFilter,
    iconStyle: "bg-indigo-50 text-indigo-600 border-indigo-200/70",
  },
  {
    title: "Missing information detection",
    description:
      "Surfaces unprovided details like budgets, deadlines, ownership, and compliance expectations.",
    icon: SearchX,
    iconStyle: "bg-blue-50 text-blue-600 border-blue-200/70",
  },
  {
    title: "Client clarification questions",
    description:
      "Organizes actionable follow-up questions by category so you can resolve gaps in one message.",
    icon: MessageSquareQuote,
    iconStyle: "bg-sky-50 text-sky-600 border-sky-200/70",
  },
  {
    title: "Deliverables checklist",
    description:
      "Tracks each deliverable with explicit confirmation status so nothing gets assumed into scope.",
    icon: ClipboardCheck,
    iconStyle: "bg-emerald-50 text-emerald-600 border-emerald-200/70",
  },
  {
    title: "Editable project brief",
    description:
      "Refines overview, objectives, scope, constraints, timeline, responsibilities, and definition of done.",
    icon: FilePenLine,
    iconStyle: "bg-indigo-50 text-indigo-600 border-indigo-200/70",
  },
  {
    title: "Copy and export-ready content",
    description:
      "Copy any individual section, a single field, or the complete Markdown-formatted brief in one click.",
    icon: CopyCheck,
    iconStyle: "bg-blue-50 text-blue-600 border-blue-200/70",
  },
];

export default function OutputOverview() {
  return (
    <>
      <section
        id="how-it-works"
        className="border-t border-slate-200/70 bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              How it works
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Three steps from raw notes to aligned scope
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-200 bg-white text-sm font-semibold text-indigo-600">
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
        </div>
      </section>

      <section
        id="features"
        className="border-t border-slate-200/70 bg-slate-50 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Features
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Structured clarity before kickoff
            </h2>
            <p className="mt-4 text-base text-slate-600">
              Designed to help freelancers and small product teams turn loose
              client messages into clear, defensible project briefs.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-indigo-200 hover:shadow-md hover:shadow-slate-900/5"
                >
                  <div
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${feature.iconStyle}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <ShieldAlert className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  Core rule: never treat assumptions as confirmed information.
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  BriefReady distinguishes verified statements from vague
                  wording and marks unavailable details explicitly as{" "}
                  <span className="font-medium text-slate-800">
                    &ldquo;Not specified&rdquo;
                  </span>{" "}
                  until your client confirms them.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
