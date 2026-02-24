import { useState } from "react";

export default function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={`app ${dark ? "dark" : ""}`}>
      {/* HERO */}
      <header className="hero fade-in">
        <div>
          <h1>Pradeep Pappusamy</h1>
          <p className="role">
            Lead Frontend Developer · React · 8+ Years Experience
          </p>
          <p className="role">Email - ppradeep73@gmail.com</p>
          <p className="role">Mobile - 9688489978</p>

          <div className="hero-actions">
            <a href="./Pradeep-Pappusamy.pdf" download className="btn primary">
              Download Resume
            </a>

            <button className="btn ghost" onClick={() => setDark(!dark)}>
              {dark ? "☀ Light" : "🌙 Dark"}
            </button>
          </div>
        </div>
      </header>

      {/* CONTENT */}
      <main className="container">
        <section className="card slide-up">
          <h2>Profile</h2>
          <p>
            Lead Frontend Developer with 8+ years of experience building
            scalable, high-performance enterprise applications using React,
            JavaScript, and TypeScript. Strong focus on performance,
            accessibility, and clean architecture.
          </p>
        </section>

        <section className="card slide-up delay-1">
          <h2>Skills</h2>
          <div className="skills">
            {[
              "React",
              "Redux",
              "TypeScript",
              "JavaScript",
              "HTML5",
              "CSS / SASS",
              "Jest",
              "RTL",
              "Accessibility (ADA)",
              "Storybook",
            ].map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>

        <section className="card slide-up delay-2">
          <h2>Experience</h2>

          <div className="timeline">
            <div className="item">
              <span className="dot" />
              <div>
                <h3>Senior Consultant - Infosys</h3>
                <p>July 2024 - Present</p>
              </div>
            </div>

            <div className="item">
              <span className="dot" />
              <div>
                <h3>Technical Lead - Photon Interactive</h3>
                <p>July 2020 - June 2024</p>
              </div>
            </div>

            <div className="item">
              <span className="dot" />
              <div>
                <h3>Software Developer - Velan Info Services</h3>
                <p>April 2017 - November 2019</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer fade-in delay-3">
        © 2026 Pradeep Pappusamy
      </footer>
    </div>
  );
}
