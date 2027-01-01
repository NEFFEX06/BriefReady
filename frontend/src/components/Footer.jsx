import { FileCheck2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
            <FileCheck2 className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-semibold text-slate-800">BriefReady</span>
          <span className="hidden text-slate-300 sm:inline">|</span>
          <span className="hidden sm:inline">
            Turn vague client requests into clear project requirements.
          </span>
        </div>

        <p className="text-xs text-slate-400">
          v0.1.0 &bull; Initial architecture scaffold
        </p>
      </div>
    </footer>
  );
}
