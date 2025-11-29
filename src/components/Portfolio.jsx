import React, { useState, useEffect } from "react";

const projects = [
  {
    title: "Bank Application",
    desc:
      "Spring Boot backend supporting account creation, login, deposit, withdrawal, and money transfer.",
    tags: ["Spring Boot", "REST API", "MySQL"],
    href: "https://github.com/Nithish671/Spring-Boot/tree/main/Bank-Application",
  },
  {
    title: "Movie Review Application",
    desc: "Movie trailer + review system using Spring Boot and React.",
    tags: ["React", "Spring Boot", "API"],
    href: "https://github.com/Nithish671/Spring-Boot/tree/main/MovieReviewApi",
  },
  {
    title: "Fruit Shop MERN Application",
    desc: "MERN CRUD application for fruit products.",
    tags: ["MERN", "MongoDB", "CRUD"],
    href: "https://fruit-shop-client-1.onrender.com",
  },
];

export default function Portfolio() {
  const [dark, setDark] = useState(false);

  // set background gradient or dark background
  useEffect(() => {
    document.body.style.background = dark
      ? "#0b1220" // darker neutral background
      : "linear-gradient(135deg,#e3f2fd,#ffebee)";
  }, [dark]);

  // init AOS if available (we're using CDN in index.html)
  useEffect(() => {
    if (window && window.AOS && typeof window.AOS.init === "function") {
      window.AOS.init({ duration: 700, once: true });
    }
  }, []);

  return (
    <div className={dark ? "text-light" : "text-dark"}>
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top py-3">
        <div className="container">
          <a className="navbar-brand fw-bold text-primary" href="#">
            Nithish C
          </a>

          {/* Dark Mode (mobile quick) */}
          <button
            className="btn btn-sm btn-outline-primary me-2 d-lg-none"
            onClick={() => setDark(!dark)}
            aria-label="Toggle dark mode"
            title="Toggle dark mode"
          >
            {dark ? <i className="bi bi-sun-fill"></i> : <i className="bi bi-moon-stars"></i>}
          </button>

          {/* Offcanvas toggler */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#mobileMenu"
            aria-controls="mobileMenu"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Desktop menu */}
          <div className="collapse navbar-collapse d-none d-lg-flex">
            <ul className="navbar-nav ms-auto gap-4 fw-semibold align-items-center">
              <li className="nav-item">
                <a className="nav-link" href="#about">
                  About
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#projects">
                  Projects
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#skills">
                  Skills
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">
                  Contact
                </a>
              </li>
            </ul>

            <button
              className="btn btn-sm btn-outline-primary ms-3"
              onClick={() => setDark(!dark)}
              aria-label="Toggle dark mode"
              title="Toggle dark mode"
            >
              {dark ? <i className="bi bi-sun-fill"></i> : <i className="bi bi-moon-stars"></i>}
            </button>
          </div>
        </div>
      </nav>

      {/* OFFCANVAS BODY (mobile) */}
      <div className="offcanvas offcanvas-end" tabIndex="-1" id="mobileMenu" aria-labelledby="mobileMenuLabel">
        <div className="offcanvas-header">
          <h5 className="offcanvas-title" id="mobileMenuLabel">
            Menu
          </h5>
          <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close" />
        </div>
        <div className="offcanvas-body d-flex flex-column gap-3">
          <a href="#about" className="fw-semibold" data-bs-dismiss="offcanvas">
            About
          </a>
          <a href="#projects" className="fw-semibold" data-bs-dismiss="offcanvas">
            Projects
          </a>
          <a href="#skills" className="fw-semibold" data-bs-dismiss="offcanvas">
            Skills
          </a>
          <a href="#contact" className="fw-semibold" data-bs-dismiss="offcanvas">
            Contact
          </a>

          <button
            className="btn btn-outline-primary mt-3"
            onClick={() => setDark(!dark)}
            aria-label="Toggle dark mode"
          >
            {dark ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </div>

      {/* MAIN */}
      <main className="container pb-5">
        {/* HERO */}
        <section className="row align-items-center py-5" data-aos="fade-up">
          <div className="col-md-6">
            <small className="text-muted">Java Full Stack Developer</small>
            <h2 className="display-5 fw-bold mt-2 text-primary">Building Full-Stack Web Apps</h2>
            <p className="mt-3 text-secondary">
              Skilled in Spring Boot, React, MERN, and MySQL. I enjoy creating clean APIs, responsive UIs,
              and polished user experiences.
            </p>

            <div className="mt-4 d-flex flex-wrap gap-3">
              <a href="#projects" className="btn btn-outline-primary fw-bold shadow-sm">
                See Projects
              </a>
              <a href="#contact" className="btn btn-outline-danger fw-bold shadow-sm">
                Contact Me
              </a>
              <a href="src\assets\Nithish_CV (2).pdf" download className="btn fw-bold btn-outline-success shadow-sm">
                <i className="bi bi-file-earmark-arrow-down me-1"></i> Resume
              </a>
            </div>
          </div>

          <div className="col-md-6" data-aos="zoom-in">
            <div className="p-4 bg-white rounded shadow-sm d-flex align-items-center gap-3 border border-primary border-opacity-25">
              <div
                className="rounded-circle text-white d-flex justify-content-center align-items-center"
                style={{ width: "90px", height: "90px", background: "#42a5f5" }}
                aria-hidden
              >
                <span className="fw-bold fs-2">NC</span>
              </div>
              <div>
                <h5 className="mb-1 text-primary">Nithish C</h5>
                <small className="text-muted">Java Full Stack Developer</small>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          className="p-4 rounded shadow-sm bg-white mt-4 border-start border-4 border-primary"
          data-aos="fade-right"
        >
          <h3 className="fw-bold text-primary">About Me</h3>
          <p className="mt-3 text-secondary">
            Detail-oriented Java Full Stack Developer with experience building responsive, scalable web
            applications using Spring Boot, React, MERN and MySQL. Focused on delivering production-ready code,
            solid APIs and clean UIs.
          </p>
          <p className="text-secondary">
            Looking for opportunities to contribute as a developer in a growth-oriented team and to keep learning
            newer technologies.
          </p>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="mt-5" data-aos="fade-up">
          <h3 className="fw-bold text-primary">Projects</h3>
          <div className="row mt-3 g-4">
            {projects.map((p) => (
              <div key={p.title} className="col-md-4 col-sm-6">
                <div
                  className="card h-100 shadow project-card border-0"
                  style={{ transition: "transform 0.25s ease" }}
                  onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
                  onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
                >
                  <div className="card-body">
                    <h5 className="card-title text-primary">{p.title}</h5>
                    <p className="card-text small text-secondary">{p.desc}</p>
                    <div className="d-flex flex-wrap gap-2 mt-2">
                      {p.tags.map((t) => (
                        <span key={t} className="badge rounded-pill text-white" style={{ background: "#7e57c2" }}>
                          {t}
                        </span>
                      ))}
                    </div>
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noreferrer"
                      className="d-block mt-3 small fw-semibold text-decoration-none text-primary"
                    >
                      View Project →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SKILLS & EDUCATION */}
        <section id="skills" className="row mt-5 g-4" data-aos="fade-up">
          <div className="col-md-6">
            <div className="p-4 bg-white rounded shadow-sm border border-info border-opacity-50 h-100">
              <h5 className="fw-bold text-info">Technical Skills</h5>
              <ul className="mt-3 text-secondary small mb-0">
                <li>
                  <strong>Programming:</strong> Java, JavaScript
                </li>
                <li>
                  <strong>Frontend:</strong> React, HTML, CSS, Bootstrap
                </li>
                <li>
                  <strong>Backend:</strong> Spring Boot, Node.js (MERN)
                </li>
                <li>
                  <strong>Database:</strong> MySQL, MongoDB
                </li>
                <li>
                  <strong>Tools:</strong> Git, GitHub, REST APIs, Postman
                </li>
              </ul>
            </div>
          </div>

          <div className="col-md-6">
            <div className="p-4 bg-white rounded shadow-sm border border-warning border-opacity-50 h-100">
              <h5 className="fw-bold text-warning">Education</h5>
              <ul className="mt-3 text-secondary small mb-0">
                <li>B.E CSE — Sardar Raja College of Engineering (2019–2023)</li>
                <li>HSC — Government Higher Secondary School (2018–2019)</li>
                <li>SSLC — State Board (2016–2017)</li>
              </ul>

              <h5 className="fw-bold mt-4 text-warning">Certifications</h5>
              <ul className="mt-2 text-secondary small mb-0">
                <li>Java Certification — HackerRank (ID: 13e447449559)</li>
              </ul>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="mt-5 p-4 bg-white rounded shadow-sm border border-danger border-opacity-50"
          data-aos="fade-up"
        >
          <h5 className="fw-bold text-danger">Contact</h5>
          <p className="mt-2 small text-secondary">
            <i className="bi bi-telephone me-1"></i> <strong>8778656124</strong>
          </p>
          <p className="small text-secondary">
            <i className="bi bi-envelope me-1"></i> <strong>nnithish671@gmail.com</strong>
          </p>
          <p className="small text-secondary">
            <i className="bi bi-link-45deg me-1"></i>
            LinkedIn:{" "}
            <a href="https://linkedin.com/in/nithish-c-b7a538284" target="_blank" rel="noreferrer">
              linkedin.com/in/nithish-c-b7a538284
            </a>
          </p>
          <p className="small text-secondary">
            <i className="bi bi-github me-1"></i>
            GitHub:{" "}
            <a href="https://github.com/Nithish671" target="_blank" rel="noreferrer">
              github.com/Nithish671
            </a>
          </p>
        </section>

        {/* FOOTER */}
        <footer className="text-center mt-5 mb-3 text-secondary small fw-semibold">
          Built with React + Bootstrap • Portfolio for Nithish C
        </footer>
      </main>
    </div>
  );
}
