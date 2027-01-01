import {
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  Quote,
} from "lucide-react";
import CopyButton from "./CopyButton.jsx";
import { formatRequirementsSection } from "../utils/formatBrief.js";

const TONE_CONFIG = {
  confirmed: {
    icon: CheckCircle2,
    iconWrap: "bg-emerald-50 text-emerald-600 border-emerald-200",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
    accentBorder: "border-l-emerald-500",
    quoteBox: "border-emerald-200/80 bg-emerald-50/50 text-emerald-900",
  },
  unclear: {
    icon: AlertTriangle,
    iconWrap: "bg-amber-50 text-amber-600 border-amber-200",
    badge: "bg-amber-50 text-amber-700 border-amber-200",
    accentBorder: "border-l-amber-500",
    quoteBox: "border-amber-200/90 bg-amber-50/70 text-amber-950",
  },
  missing: {
    icon: HelpCircle,
    iconWrap: "bg-rose-50 text-rose-600 border-rose-200",
    badge: "bg-rose-50 text-rose-700 border-rose-200",
    accentBorder: "border-l-rose-500",
    quoteBox: "border-rose-200/80 bg-rose-50/50 text-rose-900",
  },
};

export default function RequirementSection({
  id,
  title,
  subtitle,
  items,
  tone = "confirmed",
  emptyMessage = "No items listed.",
}) {
  const config = TONE_CONFIG[tone] || TONE_CONFIG.confirmed;
  const Icon = config.icon;

  return (
    <section
      id={id}
      className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <div
            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${config.iconWrap}`}
          >
            <Icon className="h-4.5 w-4.5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-semibold text-slate-900">
                {title}
              </h3>
              <span
                className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${config.badge}`}
              >
                {items.length}
              </span>
            </div>
            {subtitle && (
              <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>
            )}
          </div>
        </div>

        <CopyButton
          getText={() => formatRequirementsSection(title, items)}
          label="Copy section"
        />
      </div>

      {items.length === 0 ? (
        <p className="mt-4 text-sm text-slate-500">{emptyMessage}</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {items.map((item) => (
            <li
              key={item.id}
              className={`rounded-xl border border-slate-200/80 border-l-4 bg-slate-50/40 p-4 ${config.accentBorder}`}
            >
              <p className="text-sm font-medium text-slate-900">
                {item.summary}
              </p>

              {item.quote && (
                <blockquote
                  className={`mt-2.5 flex items-start gap-2 rounded-lg border px-3 py-2 text-xs leading-5 ${config.quoteBox}`}
                >
                  <Quote
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-70"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="font-semibold">Original quote:</span>{" "}
                    &ldquo;{item.quote}&rdquo;
                  </span>
                </blockquote>
              )}

              {item.note && (
                <p className="mt-2 text-xs leading-5 text-slate-600">
                  {item.note}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
