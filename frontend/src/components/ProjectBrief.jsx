import { useState } from "react";
import { Check, FileText, Pencil } from "lucide-react";
import CopyButton from "./CopyButton.jsx";
import { BRIEF_FIELDS } from "../data/demoAnalysis.js";
import { formatBriefSection } from "../utils/formatBrief.js";

export default function ProjectBrief({ brief, onFieldChange }) {
  const [editAll, setEditAll] = useState(false);
  const [editingField, setEditingField] = useState(null);

  return (
    <section
      id="project-brief"
      className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-600">
            <FileText className="h-4.5 w-4.5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Structured Project Brief
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Edit any field directly. Missing information remains explicitly
              marked as &ldquo;Not specified&rdquo;.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setEditAll((prev) => !prev);
              setEditingField(null);
            }}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
              editAll
                ? "border-indigo-600 bg-indigo-600 text-white hover:bg-indigo-700"
                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            {editAll ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Done editing
              </>
            ) : (
              <>
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                Edit brief
              </>
            )}
          </button>

          <CopyButton
            getText={() => formatBriefSection(brief)}
            label="Copy brief"
            variant="primary"
          />
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {BRIEF_FIELDS.map((field) => {
          const rawValue = brief[field.key] ?? "";
          const displayValue = rawValue.trim() || "Not specified";
          const isNotSpecified =
            displayValue.toLowerCase() === "not specified";
          const isEditing = editAll || editingField === field.key;
          const isWide =
            field.key === "overview" ||
            field.key === "scope" ||
            field.key === "features";

          return (
            <div
              key={field.key}
              className={`rounded-xl border border-slate-200/80 bg-slate-50/40 p-4 ${
                isWide ? "md:col-span-2" : ""
              }`}
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <label
                  htmlFor={`brief-field-${field.key}`}
                  className="text-xs font-semibold uppercase tracking-wider text-slate-500"
                >
                  {field.label}
                </label>

                <div className="flex items-center gap-1">
                  {!editAll && (
                    <button
                      type="button"
                      onClick={() =>
                        setEditingField(
                          editingField === field.key ? null : field.key
                        )
                      }
                      aria-label={
                        editingField === field.key
                          ? `Finish editing ${field.label}`
                          : `Edit ${field.label}`
                      }
                      className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-slate-500 transition hover:bg-white hover:text-indigo-600"
                    >
                      {editingField === field.key ? (
                        <>
                          <Check className="h-3 w-3" />
                          Done
                        </>
                      ) : (
                        <>
                          <Pencil className="h-3 w-3" />
                          Edit
                        </>
                      )}
                    </button>
                  )}

                  <CopyButton
                    size="xs"
                    variant="ghost"
                    label="Copy"
                    getText={() => `${field.label}:\n${displayValue}`}
                  />
                </div>
              </div>

              {isEditing ? (
                <textarea
                  id={`brief-field-${field.key}`}
                  rows={field.rows}
                  value={rawValue}
                  onChange={(event) =>
                    onFieldChange(field.key, event.target.value)
                  }
                  placeholder="Not specified"
                  className="w-full resize-y rounded-lg border border-indigo-200 bg-white px-3 py-2 text-sm leading-6 text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/15"
                />
              ) : (
                <p
                  className={`whitespace-pre-line text-sm leading-6 ${
                    isNotSpecified
                      ? "inline-flex items-center rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium italic text-slate-500"
                      : "text-slate-800"
                  }`}
                >
                  {displayValue}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
