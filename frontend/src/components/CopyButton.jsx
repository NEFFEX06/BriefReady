import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { copyToClipboard } from "../utils/formatBrief.js";

export default function CopyButton({
  getText,
  label = "Copy",
  copiedLabel = "Copied",
  variant = "secondary",
  size = "sm",
  className = "",
}) {
  const [status, setStatus] = useState("idle"); // idle | copied | error
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    try {
      const value = typeof getText === "function" ? getText() : getText;
      await copyToClipboard(value);
      setStatus("copied");
    } catch {
      setStatus("error");
    }

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setStatus("idle"), 2000);
  }

  const variantClasses =
    status === "copied"
      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
      : status === "error"
      ? "border-rose-200 bg-rose-50 text-rose-700"
      : variant === "primary"
      ? "border-indigo-600 bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm shadow-indigo-600/15"
      : variant === "ghost"
      ? "border-transparent bg-transparent text-slate-500 hover:bg-slate-100 hover:text-slate-800"
      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50";

  const sizeClasses =
    size === "xs"
      ? "px-2.5 py-1 text-xs gap-1.5 rounded-lg"
      : "px-3 py-1.5 text-xs font-medium gap-1.5 rounded-lg";

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex shrink-0 cursor-pointer items-center border font-medium transition ${variantClasses} ${sizeClasses} ${className}`}
    >
      {status === "copied" ? (
        <>
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
          {copiedLabel}
        </>
      ) : status === "error" ? (
        "Copy failed"
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          {label}
        </>
      )}
    </button>
  );
}
