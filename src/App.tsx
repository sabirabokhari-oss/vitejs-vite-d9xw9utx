

import { useState } from "react";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <div className="app">
      <nav className="navbar">
        <h2>🌊 SeaDNA</h2>
        <span>ABU DHABI MARINE INTELLIGENCE</span>
      </nav>

      <main>
        <section className="hero">
          <p className="eyebrow">DISCOVER YOUR OCEAN</p>
          <h1>Unlock the DNA<br />of our oceans.</h1>
          <p>
            Explore Abu Dhabi's marine biodiversity,
            discover hidden ecosystems and turn
            ocean data into meaningful action.
          </p>
          <button onClick={() => setActiveTab("Explore")}>
            Explore the ocean →
          </button>
        </section>

        <section className="stats">
          <div className="stat">
            <h2>Abu Dhabi</h2>
            <p>Our pilot region</p>
          </div>
          <div className="stat">
            <h2>4</h2>
            <p>Key habitat types</p>
          </div>
          <div className="stat">
            <h2>Open</h2>
            <p>Marine data sources</p>
          </div>
        </section>

        <section className="content">
          <h2>Explore marine intelligence</h2>
          <div className="tabs">
            {["Overview", "Explore", "Biodiversity", "Insights"].map(
              (tab) => (
                <button
                  key={tab}
                  className={activeTab === tab ? "active" : ""}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              )
            )}
          </div>

          <div className="panel">
            <h3>{activeTab}</h3>
            <p>
              {activeTab === "Overview"
                ? "Welcome to SeaDNA. Discover the marine ecosystems of Abu Dhabi."
                : activeTab === "Explore"
                ? "Explore mangroves, seagrass meadows, coral reefs and protected areas."
                : activeTab === "Biodiversity"
                ? "Discover marine species and biodiversity observations."
                : "Understand environmental information and discover opportunities for ocean conservation."}
            </p>
          </div>
        </section>
      </main>

      <footer>
        SeaDNA © 2026 · Protecting our oceans through data.
      </footer>
    </div>
  );
}

export default App;
