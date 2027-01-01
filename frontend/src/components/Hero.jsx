import { ArrowRight, CheckCircle2, FileText, ShieldCheck } from "lucide-react";

const HERO_HIGHLIGHTS = [
  { icon: CheckCircle2, text: "Separates facts from assumptions" },
  { icon: FileText, text: "Flags unclear quotes verbatim" },
  { icon: ShieldCheck, text: "Marks missing details as Not specified" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="border-b border-slate-200/70 bg-white pb-16 pt-14 sm:pb-20 sm:pt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1.5 text-xs font-medium text-indigo-700">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Built for freelancers and small teams
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:leading-[1.12]">
            Turn vague client requests into clear project requirements.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Paste messy emails, chat threads, or discovery notes. BriefReady
            structures confirmed facts, highlights vague wording, and surfaces
            missing decisions before you write a single line of code or quote a
            price.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#workspace"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition hover:bg-indigo-700 sm:w-auto"
            >
              Create Your Brief
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#how-it-works"
              className="inline-flex w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 sm:w-auto"
            >
              See How It Works
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-medium text-slate-500 sm:text-sm">
            {HERO_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.text} className="inline-flex items-center gap-2">
                  <Icon
                    className="h-4 w-4 shrink-0 text-blue-600"
                    aria-hidden="true"
                  />
                  <span>{item.text}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
