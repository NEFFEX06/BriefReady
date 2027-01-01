import {
  AlertCircle,
  ArrowRight,
  Loader2,
  RotateCcw,
  Sparkles,
  Trash2,
} from "lucide-react";

export default function RequestInput({
  value,
  onChange,
  onAnalyze,
  onClear,
  onLoadDemo,
  onOpenDemoDashboard,
  validationError,
  analysisError,
  isAnalyzing,
  hasResults,
  apiStatus,
  aiConfigured,
}) {
  const charCount = value.length;
  const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Client Request Input
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Paste the full email, message, or call transcript below. No short
            character limit.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onLoadDemo}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700 transition hover:bg-indigo-100"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Load Demo Request
          </button>
          <button
            type="button"
            onClick={onClear}
            disabled={
              isAnalyzing ||
              (!value && !hasResults && !validationError && !analysisError)
            }
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Clear Input
          </button>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="client-request-textarea" className="sr-only">
          Client project request
        </label>
        <textarea
          id="client-request-textarea"
          rows={7}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Paste your client's project request here..."
          aria-invalid={Boolean(validationError)}
          aria-describedby={validationError ? "request-validation-error" : undefined}
          className={`w-full resize-y rounded-xl border bg-slate-50/70 p-4 text-sm leading-6 text-slate-800 placeholder:text-slate-400 transition focus:bg-white focus:outline-none focus:ring-4 ${
            validationError
              ? "border-rose-300 focus:border-rose-500 focus:ring-rose-500/10"
              : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/10"
          }`}
        />
      </div>

      {validationError && (
        <div
          id="request-validation-error"
          role="alert"
          className="mt-3 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{validationError}</span>
        </div>
      )}

      {analysisError && (
        <div
          role="alert"
          className="mt-3 flex flex-col justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-900 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-rose-600"
              aria-hidden="true"
            />
            <div>
              <p className="font-medium text-rose-900">
                Analysis could not be completed
              </p>
              <p className="mt-0.5 text-xs leading-5 text-rose-800">
                {analysisError}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenDemoDashboard}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-rose-300 bg-white px-3.5 py-2 text-xs font-semibold text-rose-700 shadow-sm transition hover:bg-rose-100/60"
          >
            View Clothing Brand Demo
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
          <span>
            <strong className="font-semibold text-slate-700">
              {charCount.toLocaleString()}
            </strong>{" "}
            {charCount === 1 ? "character" : "characters"}
          </span>
          <span className="text-slate-300">&bull;</span>
          <span>
            <strong className="font-semibold text-slate-700">
              {wordCount.toLocaleString()}
            </strong>{" "}
            {wordCount === 1 ? "word" : "words"}
          </span>
          <span className="text-slate-300">&bull;</span>
          <span>
            AI:{" "}
            <span
              className={
                apiStatus === "online" && aiConfigured
                  ? "font-medium text-emerald-700"
                  : apiStatus === "checking"
                  ? "font-medium text-amber-700"
                  : "font-medium text-slate-600"
              }
            >
              {apiStatus === "checking"
                ? "Checking..."
                : apiStatus !== "online"
                ? "Backend offline"
                : aiConfigured
                ? "Gemini ready"
                : "Not configured"}
            </span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {hasResults && (
            <button
              type="button"
              onClick={onClear}
              disabled={isAnalyzing}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reset
            </button>
          )}

          <button
            type="button"
            onClick={onAnalyze}
            disabled={isAnalyzing}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Analyzing with Gemini...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Analyze Request
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
