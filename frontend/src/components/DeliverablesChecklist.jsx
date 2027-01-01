import { useState } from "react";
import {
  Check,
  ClipboardCheck,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import CopyButton from "./CopyButton.jsx";
import { formatDeliverablesSection } from "../utils/formatBrief.js";

export default function DeliverablesChecklist({
  deliverables,
  onToggle,
  onAdd,
  onUpdate,
  onDelete,
}) {
  const [newTitle, setNewTitle] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const confirmedCount = deliverables.filter((d) => d.confirmed).length;
  const totalCount = deliverables.length;
  const progressPercent = totalCount
    ? Math.round((confirmedCount / totalCount) * 100)
    : 0;

  function handleAdd(event) {
    event.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setNewTitle("");
  }

  function startEdit(item) {
    setEditingId(item.id);
    setEditText(item.title);
  }

  function saveEdit(id) {
    const trimmed = editText.trim();
    if (trimmed) {
      onUpdate(id, trimmed);
    }
    setEditingId(null);
    setEditText("");
  }

  return (
    <section
      id="deliverables"
      className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-600">
            <ClipboardCheck className="h-4.5 w-4.5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-semibold text-slate-900">
                Deliverables Checklist
              </h3>
              <span className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
                {confirmedCount}/{totalCount} confirmed
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              Toggle status only after explicit client confirmation.
            </p>
          </div>
        </div>

        <CopyButton
          getText={() => formatDeliverablesSection(deliverables)}
          label="Copy checklist"
        />
      </div>

      <div className="mt-4">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <ul className="mt-4 space-y-2.5">
        {deliverables.map((item) => {
          const isEditing = editingId === item.id;
          return (
            <li
              key={item.id}
              className={`rounded-xl border p-3.5 transition ${
                item.confirmed
                  ? "border-emerald-200/80 bg-emerald-50/40"
                  : "border-slate-200 bg-slate-50/40"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  <input
                    id={`deliverable-${item.id}`}
                    type="checkbox"
                    checked={item.confirmed}
                    onChange={() => onToggle(item.id)}
                    className="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded border-slate-300 text-indigo-600 accent-indigo-600"
                  />

                  <div className="min-w-0 flex-1">
                    {isEditing ? (
                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          type="text"
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") saveEdit(item.id);
                            if (e.key === "Escape") setEditingId(null);
                          }}
                          autoFocus
                          className="min-w-[200px] flex-1 rounded-lg border border-indigo-300 bg-white px-2.5 py-1 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/15"
                        />
                        <button
                          type="button"
                          onClick={() => saveEdit(item.id)}
                          aria-label="Save deliverable"
                          className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md bg-indigo-600 text-white hover:bg-indigo-700"
                        >
                          <Check className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          aria-label="Cancel edit"
                          className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <label
                        htmlFor={`deliverable-${item.id}`}
                        className="block cursor-pointer text-sm font-medium text-slate-900"
                      >
                        {item.title}
                      </label>
                    )}

                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                          item.confirmed
                            ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                            : "border-amber-200 bg-amber-50 text-amber-700"
                        }`}
                      >
                        {item.confirmed ? "Confirmed" : "Needs confirmation"}
                      </span>
                      {item.category && (
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                          {item.category}
                        </span>
                      )}
                    </div>

                    {item.note && (
                      <p className="mt-1.5 text-xs leading-5 text-slate-600">
                        {item.note}
                      </p>
                    )}
                  </div>
                </div>

                {!isEditing && (
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => startEdit(item)}
                      aria-label={`Edit ${item.title}`}
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition hover:bg-white hover:text-slate-700"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(item.id)}
                      aria-label={`Remove ${item.title}`}
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition hover:bg-white hover:text-rose-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <form onSubmit={handleAdd} className="mt-4 flex flex-col gap-2 sm:flex-row">
        <label htmlFor="new-deliverable-input" className="sr-only">
          Add deliverable
        </label>
        <input
          id="new-deliverable-input"
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Add a deliverable (starts unconfirmed)..."
          className="flex-1 rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/15"
        />
        <button
          type="submit"
          disabled={!newTitle.trim()}
          className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700 transition hover:bg-indigo-100 disabled:cursor-not-allowed disabled:opacity-45"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Deliverable
        </button>
      </form>
    </section>
  );
}
