import React, { useState } from "react";
import GenerateTab from "./GenerateTab";
import HistoryTab from "./HistoryTab";
import "./index.css";

export default function App() {
  const [tab, setTab] = useState("generate");
  return (
    <div className="container">
      <header><h1>DeepKlarity — AI Wiki Quiz</h1></header>
      <nav>
        <button onClick={() => setTab("generate")} className={tab === "generate" ? "active" : ""}>Generate Quiz</button>
        <button onClick={() => setTab("history")} className={tab === "history" ? "active" : ""}>Past Quizzes</button>
      </nav>
      <main>
        {tab === "generate" ? <GenerateTab /> : <HistoryTab />}
      </main>
    </div>
  );
}
