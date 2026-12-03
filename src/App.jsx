import { useState } from "react";
import './App.css';

function App() {
  const [prompt, setPrompt] = useState('');

  return(
    <main className="lab">
      <header>
        <h1>inference.lab</h1>
        <span>● Offline</span>
      </header>

      <section className="intro">
        <small>EXPERIMENT 001 - TEXT GENERATION</small>
        <h2>Intelligence is a playground.</h2>

        <p>
          Explore the space between instructions and Intelligence
        </p>
      </section>

      <section className="prompt-panel">
        <label htmlFor="prompt">USER PROMPT</label>

        <textarea
        id="prompt"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Ask something fascinating..."
        />

        <small>{prompt.length} characters</small>

        <button disabled>Run inference ↗</button>
      </section>
    </main>
  );
}

export default App;