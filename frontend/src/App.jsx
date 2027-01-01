import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import OutputOverview from "./components/OutputOverview.jsx";
import Footer from "./components/Footer.jsx";
import { checkBackendHealth } from "./services/api.js";

export default function App() {
  const [apiStatus, setApiStatus] = useState("checking");

  useEffect(() => {
    const controller = new AbortController();

    async function verifyBackend() {
      const result = await checkBackendHealth(controller.signal);
      if (result.aborted) return;
      setApiStatus(result.ok ? "online" : "offline");
    }

    verifyBackend();
    return () => controller.abort();
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar apiStatus={apiStatus} />
      <main className="flex-1">
        <Hero />
        <OutputOverview />
      </main>
      <Footer />
    </div>
  );
}
