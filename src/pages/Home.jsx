import { FaCode, FaDatabase, FaReact, FaRocket } from "react-icons/fa";

function Home() {
  return (
    <div className="page">

      <section className="hero">
        <h1>Developer Profile Dashboard</h1>
        <p>
          A modern React Single Page Application that integrates with the GitHub API 
          to dynamically fetch and display developer insights.
        </p>
      </section>

      <section className="features-grid">
        <div className="feature-card">
          <FaReact className="icon" />
          <h3>React Architecture</h3>
          <p>
            Built using functional components, hooks, and reusable UI patterns.
          </p>
        </div>

        <div className="feature-card">
          <FaDatabase className="icon" />
          <h3>API Integration</h3>
          <p>
            Real-time GitHub API data fetching with loading and error handling.
          </p>
        </div>

        <div className="feature-card">
          <FaCode className="icon" />
          <h3>Clean Code Structure</h3>
          <p>
            Organized folder structure with separation of components and pages.
          </p>
        </div>

        <div className="feature-card">
          <FaRocket className="icon" />
          <h3>Performance Focused</h3>
          <p>
            Lightweight build using Vite with optimized rendering.
          </p>
        </div>
      </section>

    </div>
  );
}

export default Home;