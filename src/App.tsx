import "./App.css";
import PlatformerGame from "./game/PlatformerGame";

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>🧬 Fold &amp; Run</h1>
        <p className="subtitle">Lectures 5 &amp; 6: Protein Structure &amp; Function</p>
      </header>
      <PlatformerGame />
    </div>
  );
}

export default App;
