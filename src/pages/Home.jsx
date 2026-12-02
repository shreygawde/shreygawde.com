import { useEffect, useRef, useState } from "react";
import "./Home.css";

const portfolio = {
  name: "SHREY GAWDE",
  location: "MUMBAI, INDIA",
  resumeUrl: "/new_assets/resume.pdf",
  contacts: [
    { label: "GitHub", href: "https://github.com/shreygawde", icon: "github" },
    { label: "Instagram", href: "https://www.instagram.com/shreygawde/", icon: "instagram" },
    { label: "X / Twitter", href: "https://x.com/GawdeShrey", icon: "x" },
    { label: "Reddit", href: "https://www.reddit.com/user/Shreyaldo07/", icon: "reddit" },
    { label: "Email", href: "mailto:shreygawde@gmail.com", icon: "email" },
  ],
  projects: [
    { name: "HephSpot", description: "A satellite-based thermal monitoring platform in development." },
    { name: "Anabolick", description: "A high-protein food and app concept blending nutrition, design and performance tracking.", href: "https://github.com/shreygawde/anabolick" },
  ],
  miniProjects: [
    { name: "Clearfeed", description: "A context-aware news feed with a multi-perspective Source Lens.", href: "https://clearfeed-dun.vercel.app/" },
  ],
  about: "I'm a Computer Engineering student at TSEC, Mumbai. I work across full-stack development and applied AI, with a strong interest in design.",
  skills: [
    { category: "Languages", items: "Python · Java · JavaScript · SQL" },
    { category: "Frontend", items: "React · Vite · Tailwind CSS" },
    { category: "Backend & Data", items: "FastAPI · PostgreSQL · PostGIS" },
    { category: "AI / ML", items: "scikit-learn · LightGBM · Feature Engineering" },
    { category: "Design & Tools", items: "UI Design · Git/GitHub · FL Studio · Serum" },
  ],
};

const panels = [
  { id: "projects", label: "PROJECTS" },
  { id: "about", label: "ABOUT / SKILLS" },
  { id: "contact", label: "CONTACT" },
];

const contactIcons = {
  github: <path fill="currentColor" d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.17c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.15-3.02-.11-.28-.5-1.43.11-2.98 0 0 .94-.3 3.08 1.15a10.72 10.72 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.55.23 2.7.11 2.98.72.79 1.15 1.79 1.15 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.17c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></>,
  x: <path fill="currentColor" stroke="none" d="M18.9 2H22l-6.77 7.74L23.2 22h-6.24l-4.9-7.51L5.49 22H2.36l7.24-8.28L.8 2h6.4l4.43 6.83L18.9 2Zm-1.1 18h1.73L6.25 3.9H4.4L17.8 20Z" />,
  reddit: <><path d="M19.5 12.1a2.1 2.1 0 1 0-2.9-2c-1.15-.65-2.6-1.03-4.15-1.08l.83-3.9 2.74.58a1.55 1.55 0 1 0 .3-1.43l-3.44-.73a.65.65 0 0 0-.77.5L11.03 9C9.4 9.1 7.9 9.48 6.75 10.17a2.1 2.1 0 1 0-2.8 2.06 4.5 4.5 0 0 0-.07.77c0 2.78 3.63 5.04 8.12 5.04s8.12-2.26 8.12-5.04c0-.31-.04-.61-.12-.9Z" /><circle cx="8.6" cy="12.8" r=".9" fill="currentColor" stroke="none" /><circle cx="15.4" cy="12.8" r=".9" fill="currentColor" stroke="none" /><path d="M8.8 15.3c1.35 1.1 5.05 1.1 6.4 0" /></>,
  email: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
};

export default function Home() {
  const [flashlightOn, setFlashlightOn] = useState(false);
  const [touchPhase, setTouchPhase] = useState("off");
  const [openPanel, setOpenPanel] = useState(null);
  const heroRef = useRef(null);
  const touchPointer = useRef(null);
  const fadeTimer = useRef(null);

  useEffect(() => {
    function finishTouch() {
      if (touchPointer.current === null) return;
      touchPointer.current = null;
      setTouchPhase("fading");
      clearTimeout(fadeTimer.current);
      fadeTimer.current = setTimeout(() => setTouchPhase("off"), 180);
    }

    function handleVisibility() {
      if (document.hidden) finishTouch();
    }

    window.addEventListener("blur", finishTouch);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      window.removeEventListener("blur", finishTouch);
      document.removeEventListener("visibilitychange", handleVisibility);
      clearTimeout(fadeTimer.current);
    };
  }, []);

  function positionFlashlight(event) {
    if (!heroRef.current) return;
    const bounds = heroRef.current.getBoundingClientRect();
    heroRef.current.style.setProperty("--beam-x", `${event.clientX - bounds.left}px`);
    heroRef.current.style.setProperty("--beam-y", `${event.clientY - bounds.top}px`);
  }

  function handlePointerDown(event) {
    if (event.pointerType !== "touch") {
      if (flashlightOn) positionFlashlight(event);
      return;
    }
    if (!event.isPrimary || touchPointer.current !== null ||
        event.target.closest("a, button, summary, input, select, textarea, [contenteditable], [role='button'], .hero__link")) return;

    clearTimeout(fadeTimer.current);
    touchPointer.current = event.pointerId;
    positionFlashlight(event);
    setTouchPhase("active");
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event) {
    if (event.pointerType === "touch") {
      if (event.pointerId === touchPointer.current) positionFlashlight(event);
    } else if (flashlightOn && touchPointer.current === null) {
      positionFlashlight(event);
    }
  }

  function handlePointerEnd(event) {
    if (event.pointerId !== touchPointer.current) return;
    touchPointer.current = null;
    setTouchPhase("fading");
    clearTimeout(fadeTimer.current);
    fadeTimer.current = setTimeout(() => setTouchPhase("off"), 180);
  }

  return (
    <main
      className={`hero${touchPhase === "active" ? " hero--touching" : ""}${openPanel ? " hero--panel-open" : ""}`}
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onLostPointerCapture={handlePointerEnd}
    >
      {(flashlightOn || touchPhase !== "off") && (
        <div className={`hero__texture${flashlightOn ? " hero__texture--starting" : touchPhase === "fading" ? " hero__texture--fading" : ""}`} aria-hidden="true" />
      )}

      <svg className="hero__fragment hero__fragment--left" viewBox="0 0 110 220" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="fragment-left-metal" x1="0" y1="0" x2="1" y2=".7">
            <stop offset="0%" stopColor="#353535" /><stop offset="22%" stopColor="#eee" /><stop offset="32%" stopColor="#555" /><stop offset="49%" stopColor="#151515" /><stop offset="57%" stopColor="#eee" /><stop offset="70%" stopColor="#555" /><stop offset="100%" stopColor="#bdbdbd" />
          </linearGradient>
        </defs>
        <path fill="url(#fragment-left-metal)" d="M-10 12 31 46 62 53 44 72 101 88 59 101 38 131 65 181 24 160 -8 211 6 146 -12 123 16 102 -5 73 17 64Z" />
        <path d="M-2 20 29 55 50 57 34 73 82 88 50 96 27 131 54 171 M8 104l17 4-17 34" fill="none" stroke="#f5f5f5" strokeWidth="1" opacity=".65" />
      </svg>
      <svg className="hero__fragment hero__fragment--right" viewBox="0 0 110 220" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="fragment-right-metal" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#333" /><stop offset="19%" stopColor="#eee" /><stop offset="34%" stopColor="#4a4a4a" /><stop offset="48%" stopColor="#ddd" /><stop offset="60%" stopColor="#222" /><stop offset="76%" stopColor="#bdbdbd" /><stop offset="100%" stopColor="#444" />
          </linearGradient>
        </defs>
        <path fill="url(#fragment-right-metal)" d="M119 7 86 48 57 60 69 80 16 105 65 112 83 137 52 196 91 162 118 210 105 144 124 119 99 94 119 72 95 65Z" />
        <path d="M113 17 88 58 69 65 79 83 35 104 73 108 93 136 64 183 M109 98l-17 7 18 35" fill="none" stroke="#f5f5f5" strokeWidth="1" opacity=".65" />
      </svg>

      <header className="hero__header">
        <img className="hero__logo" src="/new_assets/herologo.png" alt="Shrey" />
        <button
          className="hero__toggle"
          type="button"
          aria-label="Flashlight"
          aria-pressed={flashlightOn}
          onClick={() => setFlashlightOn((on) => !on)}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
            <defs>
              <linearGradient id="flashlight-metal" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fafafa" />
                <stop offset="30%" stopColor="#777" />
                <stop offset="50%" stopColor="#fff" />
                <stop offset="70%" stopColor="#888" />
                <stop offset="100%" stopColor="#e8e8e8" />
              </linearGradient>
            </defs>
            <path d="M9 2h6l-.7 4H9.7L9 2Zm.7 4L7 10v2h10v-2l-2.7-4M9 12v8a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-8M12 15v3" stroke="url(#flashlight-metal)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </header>

      <section className="hero__content" aria-labelledby="hero-title">
        <h1 id="hero-title">{portfolio.name}</h1>
        <div className="hero__controls" aria-label="Portfolio information">
          <a href={portfolio.resumeUrl} target="_blank" rel="noopener noreferrer">RÉSUMÉ <span aria-hidden="true">↗</span></a>
          {panels.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-expanded={openPanel === id}
              aria-controls={`hero-panel-${id}`}
              onClick={() => setOpenPanel((current) => current === id ? null : id)}
            >{label}</button>
          ))}
        </div>

        <div className="hero__panels">
          <div id="hero-panel-projects" className={`hero__panel${openPanel === "projects" ? " hero__panel--open" : ""}`} aria-hidden={openPanel !== "projects"} inert={openPanel !== "projects"}>
            <div className="hero__panel-inner">
              <h2>PROJECTS</h2>
              <ul className="hero__project-list">
                {portfolio.projects.map((project) => (
                  <li key={project.name}>
                    <h3>{project.href ? <a href={project.href} target="_blank" rel="noopener noreferrer">{project.name} <span aria-hidden="true">↗</span></a> : project.name}</h3>
                    <p>{project.description}</p>
                  </li>
                ))}
              </ul>
              <details className="hero__mini-projects">
                <summary>MINI PROJECTS</summary>
                <ul className="hero__project-list">
                  {portfolio.miniProjects.map((project) => (
                    <li key={project.name}>
                      <h3><a href={project.href} target="_blank" rel="noopener noreferrer">{project.name} <span aria-hidden="true">↗</span></a></h3>
                      <p>{project.description}</p>
                    </li>
                  ))}
                </ul>
              </details>
            </div>
          </div>
          <div id="hero-panel-about" className={`hero__panel${openPanel === "about" ? " hero__panel--open" : ""}`} aria-hidden={openPanel !== "about"} inert={openPanel !== "about"}>
            <div className="hero__panel-inner">
              <h2>ABOUT</h2>
              <p>{portfolio.about}</p>
              <h2>SKILLS</h2>
              <dl className="hero__skills">
                {portfolio.skills.map(({ category, items }) => <div key={category}><dt>{category}</dt><dd>{items}</dd></div>)}
              </dl>
            </div>
          </div>
          <div id="hero-panel-contact" className={`hero__panel${openPanel === "contact" ? " hero__panel--open" : ""}`} aria-hidden={openPanel !== "contact"} inert={openPanel !== "contact"}>
            <div className="hero__panel-inner">
              <h2>CONTACT</h2>
              <ul className="hero__contact-list">
                {portfolio.contacts.map(({ label, href, icon }) => (
                  <li key={label}>
                    <a href={href} aria-label={label} {...(!href.startsWith("mailto:") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{contactIcons[icon]}</svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="hero__bottom">
        <span>{portfolio.location}</span>
      </div>
    </main>
  );
}
