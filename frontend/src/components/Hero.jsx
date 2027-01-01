import { useState } from "react";
import { ArrowRight, Lock, ShieldCheck, Sparkles } from "lucide-react";

const SAMPLE_REQUEST =
  "We need a modern website for our consulting business with a client portal, booking calendar, and maybe payments. It should look clean and launch soon.";

export default function Hero() {
  const [requestText, setRequestText] = useState("");

  const charCount = requestText.length;

  return (
    <section className="relative overflow-hidden bg-white pb-16 pt-14 sm:pb-24 sm:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem] bg-[radial-gradient(ellipse_at_top,_rgba(99,102,241,0.12),_rgba(59,130,246,0.06)_40%,_transparent_70%)]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/70 px-3.5 py-1.5 text-xs font-medium text-indigo-700">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Phase 1 Foundation &bull; AI integration coming next
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
            Turn vague client requests into{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              clear project requirements.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Paste an email, chat thread, or discovery note. BriefReady will
            separate what is confirmed, what is unclear, and what is still
            missing &mdash; so your team never builds on assumptions.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#request-preview"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-indigo-600/25 transition hover:from-blue-700 hover:to-indigo-700 sm:w-auto"
            >
              Preview Intake Workspace
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#outputs"
              className="inline-flex w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 sm:w-auto"
            >
              Explore Brief Structure
            </a>
          </div>
        </div>

        <div
          id="request-preview"
          className="mx-auto mt-14 max-w-4xl rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-7"
        >
          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Client Request Intake
              </h2>
              <p className="mt-0.5 text-sm text-slate-500">
                UI scaffold ready for the upcoming LLM analysis endpoint.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setRequestText(SAMPLE_REQUEST)}
              className="self-start rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700 transition hover:bg-blue-100 sm:self-auto"
            >
              Load Sample Request
            </button>
          </div>

          <div className="mt-4">
            <label htmlFor="client-request-input" className="sr-only">
              Paste a client project request
            </label>
            <textarea
              id="client-request-input"
              rows={5}
              value={requestText}
              onChange={(event) => setRequestText(event.target.value)}
              placeholder="Paste a client email, Slack message, or project note here..."
              className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm leading-6 text-slate-800 placeholder:text-slate-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
            />
          </div>

          <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="h-4 w-4 shrink-0 text-indigo-600" aria-hidden="true" />
              <span>
                Rule enforced: assumptions are never marked as confirmed.
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-400">{charCount} chars</span>
              <button
                type="button"
                disabled
                title="AI analysis will be enabled in the next development phase."
                className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-400"
              >
                <Lock className="h-4 w-4" aria-hidden="true" />
                Analyze Request (Coming Soon)
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
