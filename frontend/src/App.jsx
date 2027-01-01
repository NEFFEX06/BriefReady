import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import RequestInput from "./components/RequestInput.jsx";
import AnalysisDashboard from "./components/AnalysisDashboard.jsx";
import OutputOverview from "./components/OutputOverview.jsx";
import Footer from "./components/Footer.jsx";
import {
  DEMO_REQUEST_TEXT,
  createDemoAnalysis,
} from "./data/demoAnalysis.js";
import {
  analyzeProjectRequest,
  checkBackendHealth,
} from "./services/api.js";

function createItemId(prefix) {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function App() {
  const [apiStatus, setApiStatus] = useState("checking");
  const [aiConfigured, setAiConfigured] = useState(false);
  const [requestText, setRequestText] = useState("");
  const [validationError, setValidationError] = useState("");
  const [analysisError, setAnalysisError] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function verifyBackend() {
      const result = await checkBackendHealth(controller.signal);
      if (result.aborted) return;
      setApiStatus(result.ok ? "online" : "offline");
      setAiConfigured(Boolean(result.ok && result.data?.ai_configured));
    }

    verifyBackend();
    return () => controller.abort();
  }, []);

  function handleRequestChange(nextValue) {
    setRequestText(nextValue);
    if (validationError && nextValue.trim()) {
      setValidationError("");
    }
    if (analysisError) {
      setAnalysisError("");
    }
  }

  function handleLoadDemoRequest() {
    setRequestText(DEMO_REQUEST_TEXT);
    setValidationError("");
    setAnalysisError("");
  }

  function handleOpenDemoDashboard() {
    if (!requestText.trim()) {
      setRequestText(DEMO_REQUEST_TEXT);
    }
    setValidationError("");
    setAnalysisError("");
    setAnalysis(createDemoAnalysis());
  }

  async function handleAnalyzeRequest() {
    const trimmed = requestText.trim();
    if (!trimmed) {
      setValidationError(
        "Please paste a client project request before clicking Analyze Request."
      );
      setAnalysisError("");
      return;
    }

    setValidationError("");
    setAnalysisError("");
    setIsAnalyzing(true);
    try {
      const result = await analyzeProjectRequest(trimmed);
      if (result.aborted) return;

      if (!result.ok) {
        setAnalysisError(
          result.error ||
            "Unable to analyze this request right now. Please try again."
        );
        return;
      }

      setAnalysis(result.data);
    } finally {
      setIsAnalyzing(false);
    }
  }

  function handleResetWorkspace() {
    setRequestText("");
    setValidationError("");
    setAnalysisError("");
    setAnalysis(null);
  }

  function handleToggleDeliverable(id) {
    setAnalysis((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        deliverables: prev.deliverables.map((item) =>
          item.id === id ? { ...item, confirmed: !item.confirmed } : item
        ),
      };
    });
  }

  function handleAddDeliverable(title) {
    setAnalysis((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        deliverables: [
          ...prev.deliverables,
          {
            id: createItemId("del"),
            title,
            category: "Added manually",
            confirmed: false,
            note: "Added by user — requires client confirmation before moving to Confirmed.",
          },
        ],
      };
    });
  }

  function handleUpdateDeliverable(id, title) {
    setAnalysis((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        deliverables: prev.deliverables.map((item) =>
          item.id === id ? { ...item, title } : item
        ),
      };
    });
  }

  function handleDeleteDeliverable(id) {
    setAnalysis((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        deliverables: prev.deliverables.filter((item) => item.id !== id),
      };
    });
  }

  function handleAddQuestion({ category, question }) {
    setAnalysis((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        clarificationQuestions: [
          ...prev.clarificationQuestions,
          { id: createItemId("q"), category, question },
        ],
      };
    });
  }

  function handleUpdateQuestion(id, question) {
    setAnalysis((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        clarificationQuestions: prev.clarificationQuestions.map((item) =>
          item.id === id ? { ...item, question } : item
        ),
      };
    });
  }

  function handleDeleteQuestion(id) {
    setAnalysis((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        clarificationQuestions: prev.clarificationQuestions.filter(
          (item) => item.id !== id
        ),
      };
    });
  }

  function handleBriefFieldChange(fieldKey, value) {
    setAnalysis((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        brief: {
          ...prev.brief,
          [fieldKey]: value,
        },
      };
    });
  }

  const hasCustomInput = Boolean(
    requestText.trim() && requestText.trim() !== DEMO_REQUEST_TEXT
  );

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar apiStatus={apiStatus} />

      <main className="flex-1">
        <Hero />

        <section
          id="workspace"
          className="scroll-mt-16 bg-slate-50 py-14 sm:py-18"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                  Workspace
                </p>
                <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Turn a client message into a clear brief
                </h2>
              </div>
              <p className="max-w-md text-sm text-slate-500">
                Paste any raw request below. Missing decisions stay explicitly
                marked as &ldquo;Not specified&rdquo;.
              </p>
            </div>

            <RequestInput
              value={requestText}
              onChange={handleRequestChange}
              onAnalyze={handleAnalyzeRequest}
              onClear={handleResetWorkspace}
              onLoadDemo={handleLoadDemoRequest}
              onOpenDemoDashboard={handleOpenDemoDashboard}
              validationError={validationError}
              analysisError={analysisError}
              isAnalyzing={isAnalyzing}
              hasResults={Boolean(analysis)}
              apiStatus={apiStatus}
              aiConfigured={aiConfigured}
            />

            <AnalysisDashboard
              analysis={analysis}
              isAnalyzing={isAnalyzing}
              hasCustomInput={hasCustomInput}
              onOpenDemo={handleOpenDemoDashboard}
              onReset={handleResetWorkspace}
              onToggleDeliverable={handleToggleDeliverable}
              onAddDeliverable={handleAddDeliverable}
              onUpdateDeliverable={handleUpdateDeliverable}
              onDeleteDeliverable={handleDeleteDeliverable}
              onAddQuestion={handleAddQuestion}
              onUpdateQuestion={handleUpdateQuestion}
              onDeleteQuestion={handleDeleteQuestion}
              onBriefFieldChange={handleBriefFieldChange}
            />
          </div>
        </section>

        <OutputOverview />
      </main>

      <Footer />
    </div>
  );
}
