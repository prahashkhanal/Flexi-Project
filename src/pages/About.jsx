import React from 'react';
import './About.css';

function About(){
  return (
    <main className="about-page">
      <header className="about-header">
        <h2>About This Project</h2>
        <p className="muted">A compact Formula 1 information site built with React and Vite. Uses Ergast data (via api.jolpi.ca) and local assets.</p>
      </header>

      <section className="about-grid">
        <div className="about-left card">
          <h3>What is this?</h3>
          <p>This app shows drivers, constructors, fixtures and standings. It includes interactive features like the Predict page where users can save podium predictions locally.</p>

          <h4>Pages included</h4>
          <ul>
            <li>Home (news & next race)</li>
            <li>Drivers</li>
            <li>Constructors</li>
            <li>Fixtures</li>
            <li>Standings</li>
            <li>Records</li>
            <li>Predict (Podium prediction form)</li>
          </ul>
        </div>

        <aside className="about-right card">
          <h3>Tech & How to run</h3>
          <ul>
            <li>React + Vite</li>
            <li>react-router-dom for routing</li>
            <li>Ergast API (via <code>https://api.jolpi.ca/ergast/</code>)</li>
            <li>Local assets under <code>src/assets</code></li>
          </ul>

          <h4>Run locally</h4>
          <ol>
            <li><code>npm install</code></li>
            <li><code>npm run dev</code></li>
            <li>Open <code>http://localhost:5173</code></li>
          </ol>

          <h4>Rubric mapping</h4>
          <p>Includes multiple pages, interactive JS demo (Predict), validation, and persistent storage (localStorage).</p>
        </aside>
      </section>
    </main>
  )
}

export default About;
