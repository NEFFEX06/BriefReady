import { useState } from "react";
import {
  Check,
  MessageSquareQuote,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import CopyButton from "./CopyButton.jsx";
import { formatQuestionsSection } from "../utils/formatBrief.js";

const QUESTION_CATEGORIES = [
  "Scope & Catalog",
  "Accounts & Tracking",
  "Payments & Shipping",
  "Design & Content",
  "Platform & Timeline",
  "General",
];

export default function ClarificationQuestions({
  questions,
  onAdd,
  onUpdate,
  onDelete,
}) {
  const [newQuestion, setNewQuestion] = useState("");
  const [newCategory, setNewCategory] = useState("Scope & Catalog");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const grouped = questions.reduce((acc, q) => {
    const key = q.category || "General";
    if (!acc[key]) acc[key] = [];
    acc[key].push(q);
    return acc;
  }, {});

  function handleAdd(event) {
    event.preventDefault();
    const trimmed = newQuestion.trim();
    if (!trimmed) return;
    onAdd({ category: newCategory, question: trimmed });
    setNewQuestion("");
  }

  function startEdit(q) {
    setEditingId(q.id);
    setEditText(q.question);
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
      id="questions"
      className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-600">
            <MessageSquareQuote className="h-4.5 w-4.5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-semibold text-slate-900">
                Client Clarification Questions
              </h3>
              <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700">
                {questions.length}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              Edit, add, or copy questions grouped by topic before kickoff.
            </p>
          </div>
        </div>

        <CopyButton
          getText={() => formatQuestionsSection(questions)}
          label="Copy all questions"
        />
      </div>

      <div className="mt-5 space-y-5">
        {Object.entries(grouped).map(([category, items]) => (
          <div key={category}>
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {category}
              </h4>
              <CopyButton
                size="xs"
                variant="ghost"
                label="Copy group"
                getText={() =>
                  `${category}:\n${items
                    .map((item, idx) => `${idx + 1}. ${item.question}`)
                    .join("\n")}`
                }
              />
            </div>

            <ul className="space-y-2">
              {items.map((item, index) => {
                const isEditing = editingId === item.id;
                return (
                  <li
                    key={item.id}
                    className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-3.5"
                  >
                    {isEditing ? (
                      <div className="space-y-2">
                        <textarea
                          rows={2}
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          autoFocus
                          className="w-full rounded-lg border border-indigo-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/15"
                        />
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50"
                          >
                            <X className="h-3.5 w-3.5" />
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={() => saveEdit(item.id)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-indigo-700"
                          >
                            <Check className="h-3.5 w-3.5" />
                            Save
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm leading-6 text-slate-800">
                          <span className="mr-2 font-semibold text-indigo-600">
                            {index + 1}.
                          </span>
                          {item.question}
                        </p>

                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            onClick={() => startEdit(item)}
                            aria-label="Edit question"
                            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition hover:bg-white hover:text-slate-700"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDelete(item.id)}
                            aria-label="Delete question"
                            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition hover:bg-white hover:text-rose-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <form
        onSubmit={handleAdd}
        className="mt-5 flex flex-col gap-2 border-t border-slate-100 pt-4 sm:flex-row"
      >
        <label htmlFor="question-category" className="sr-only">
          Question category
        </label>
        <select
          id="question-category"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          className="rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm text-slate-700 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/15"
        >
          {QUESTION_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <label htmlFor="new-question-input" className="sr-only">
          Add clarification question
        </label>
        <input
          id="new-question-input"
          type="text"
          value={newQuestion}
          onChange={(e) => setNewQuestion(e.target.value)}
          placeholder="Add a clarification question for the client..."
          className="flex-1 rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/15"
        />

        <button
          type="submit"
          disabled={!newQuestion.trim()}
          className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 transition hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-45"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Question
        </button>
      </form>
    </section>
  );
}
