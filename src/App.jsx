import { useState } from "react";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <header className="header">
        <h1>Pradeep Pappusamy</h1>
        <p>Lead Frontend Developer | React</p>

        <div className="actions">
          <a href="/Pradeep-Pappusamy-Resume.pdf" download className="btn">
            📄 Download Resume
          </a>

          <button
            className="btn secondary"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>
      </header>

      <section>
        <h2>Profile</h2>
        <p>
          Lead Frontend Developer with 8+ years of experience building scalable,
          high-performance web applications using React, JavaScript, and
          TypeScript.
        </p>
      </section>

      <section>
        <h2>Skills</h2>
        <div className="skills">
          {[
            "React",
            "Redux",
            "JavaScript",
            "TypeScript",
            "HTML",
            "CSS / SASS",
            "Jest",
            "React Testing Library",
            "Accessibility (ADA)",
          ].map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section>
        <h2>Experience</h2>
        <ul>
          <li>
            <strong>Senior Consultant – Infosys</strong> (2024 – Present)
          </li>
          <li>
            <strong>Technical Lead – Photon Interactive</strong> (2020 – 2024)
          </li>
          <li>
            <strong>Software Developer – Velan Info Services</strong> (2017 –
            2019)
          </li>
        </ul>
      </section>

      <footer>© 2026 Pradeep Pappusamy</footer>
    </div>
  );
}
