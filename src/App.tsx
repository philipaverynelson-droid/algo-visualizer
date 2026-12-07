import { useState } from "react";
import "./App.css";
import { SortingPage } from "./pages/SortingPage";
import { GraphPage } from "./pages/GraphPage";
import { DPPage } from "./pages/DPPage";
import { NPCPage } from "./pages/NPCPage";

type Tab = "sorting" | "graph" | "dp" | "npc";

const TABS: { id: Tab; label: string }[] = [
  { id: "sorting", label: "Sorting" },
  { id: "graph", label: "Graph" },
  { id: "dp", label: "Dynamic Programming" },
  { id: "npc", label: "NP-Completeness" },
];

function App() {
  const [tab, setTab] = useState<Tab>("sorting");

  return (
    <div className="app">
      <header className="app-header">
        <h1>Algorithm Visualizer</h1>
        <nav className="tabs">
          {TABS.map((t) => (
            <button key={t.id} className={tab === t.id ? "tab active" : "tab"} onClick={() => setTab(t.id)}>
              {t.label}
            </button>
          ))}
        </nav>
      </header>
      <main>
        {tab === "sorting" && <SortingPage />}
        {tab === "graph" && <GraphPage />}
        {tab === "dp" && <DPPage />}
        {tab === "npc" && <NPCPage />}
      </main>
    </div>
  );
}

export default App;
