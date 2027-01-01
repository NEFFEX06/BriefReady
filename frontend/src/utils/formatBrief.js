import { BRIEF_FIELDS } from "../data/demoAnalysis.js";

/**
 * Safely copy text to clipboard with a fallback for restricted environments.
 */
export async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  const succeeded = document.execCommand("copy");
  document.body.removeChild(textarea);

  if (!succeeded) {
    throw new Error("Copy to clipboard is not supported in this browser.");
  }
}

export function formatRequirementsSection(title, items) {
  const lines = [`## ${title}`];
  if (!items.length) {
    lines.push("- None listed");
    return lines.join("\n");
  }

  items.forEach((item) => {
    lines.push(`- ${item.summary}`);
    if (item.quote) {
      lines.push(`  Original quote: "${item.quote}"`);
    }
    if (item.note) {
      lines.push(`  Note: ${item.note}`);
    }
  });

  return lines.join("\n");
}

export function formatDeliverablesSection(deliverables) {
  const lines = ["## Deliverables Checklist"];
  if (!deliverables.length) {
    lines.push("- None listed");
    return lines.join("\n");
  }

  deliverables.forEach((item) => {
    const marker = item.confirmed ? "[x]" : "[ ]";
    const status = item.confirmed ? "Confirmed" : "Needs confirmation";
    lines.push(`- ${marker} ${item.title} (${status})`);
    if (item.note) {
      lines.push(`  Note: ${item.note}`);
    }
  });

  return lines.join("\n");
}

export function formatQuestionsSection(questions) {
  const lines = ["## Client Clarification Questions"];
  if (!questions.length) {
    lines.push("- None listed");
    return lines.join("\n");
  }

  const grouped = questions.reduce((acc, q) => {
    const key = q.category || "General";
    if (!acc[key]) acc[key] = [];
    acc[key].push(q.question);
    return acc;
  }, {});

  Object.entries(grouped).forEach(([category, list]) => {
    lines.push(`\n### ${category}`);
    list.forEach((text, index) => {
      lines.push(`${index + 1}. ${text}`);
    });
  });

  return lines.join("\n");
}

export function formatBriefSection(brief) {
  const lines = ["## Structured Project Brief"];
  BRIEF_FIELDS.forEach(({ key, label }) => {
    const value = (brief[key] || "").trim() || "Not specified";
    lines.push(`\n### ${label}\n${value}`);
  });
  return lines.join("\n");
}

export function formatCompleteBrief({
  isDemo,
  provider,
  model,
  confirmedRequirements,
  unclearRequirements,
  missingDecisions,
  deliverables,
  clarificationQuestions,
  brief,
}) {
  const header = [
    "# BriefReady Project Brief",
    isDemo
      ? "> Demonstration Data — Not AI-Generated: Sample clothing brand e-commerce brief (not an analysis of a custom pasted request)."
      : `> Generated with BriefReady AI (${(provider || "gemini").toUpperCase()}${
          model ? ` / ${model}` : ""
        }). Verify all items with the client before kickoff.`,
    "",
  ]
    .filter((line) => line !== "")
    .join("\n");

  return [
    header,
    formatBriefSection(brief),
    formatRequirementsSection("Confirmed Requirements", confirmedRequirements),
    formatRequirementsSection("Unclear Requirements", unclearRequirements),
    formatRequirementsSection("Missing Decisions", missingDecisions),
    formatDeliverablesSection(deliverables),
    formatQuestionsSection(clarificationQuestions),
  ].join("\n\n");
}
