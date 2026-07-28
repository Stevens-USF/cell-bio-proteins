import { useState } from "react";
import "./App.css";
import PlatformerGame from "./game/PlatformerGame";
import QuizGame from "./games/QuizGame";

type Screen = "menu" | "platformer" | "quiz";

function App() {
  const [screen, setScreen] = useState<Screen>("menu");

  return (
    <div className="app">
      <header className="app-header">
        <h1>🧬 Fold &amp; Run</h1>
        <p className="subtitle">Lectures 5 &amp; 6: Protein Structure &amp; Function</p>
      </header>

      {screen !== "menu" && (
        <button className="back-btn" onClick={() => setScreen("menu")}>
          ← Back to menu
        </button>
      )}

      {screen === "menu" && (
        <div className="menu">
          <button className="menu-card" onClick={() => setScreen("platformer")}>
            <span className="menu-icon">🧬</span>
            <span className="menu-title">Fold &amp; Run</span>
            <span className="menu-desc">Platform your way through folding, answering questions to proceed</span>
          </button>
          <button className="menu-card" onClick={() => setScreen("quiz")}>
            <span className="menu-icon">📝</span>
            <span className="menu-title">Quiz Mode</span>
            <span className="menu-desc">Classic multiple choice, one question at a time</span>
          </button>
        </div>
      )}

      {screen === "platformer" && <PlatformerGame />}
      {screen === "quiz" && <QuizGame onExit={() => setScreen("menu")} />}
    </div>
  );
}

export default App;
