function About() {
  return (
    <div className="page">

      <section className="section-card">
        <h1>About This Project</h1>
        <p>
          This project was developed to demonstrate proficiency in modern
          frontend development using React and API-driven architecture.
        </p>
      </section>

      <section className="section-card">
        <h2>Technical Overview</h2>
        <ul>
          <li>React Functional Components</li>
          <li>React Router for SPA Navigation</li>
          <li>useState Hook for State Management</li>
          <li>Async/Await API Calls</li>
          <li>Conditional Rendering</li>
          <li>Responsive Grid Layout</li>
        </ul>
      </section>

      <section className="section-card">
        <h2>Project Objectives</h2>
        <p>
          The goal was to simulate a real-world dashboard environment that
          consumes external API data, manages dynamic state, and presents
          structured information in a professional interface.
        </p>
      </section>

    </div>
  );
}

export default About;