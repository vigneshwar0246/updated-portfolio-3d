"use client";

import { FormEvent, ReactNode, useEffect, useRef, useState } from "react";
import Lenis from "lenis";

const RESUME_URL = "/resume.pdf";
const socials = {
  github: "https://github.com/vigneshwar0246",
  leetcode: "https://leetcode.com/u/vigneshwar_vicky/",
  linkedin: "https://www.linkedin.com/in/vigneshwar0246/",
};

const skillGroups = [
  ["Programming", ["Python", "Java", "C"]],
  ["AI / ML", ["Machine Learning", "Deep Learning", "NLP", "Generative AI", "LLMs"]],
  ["Computer Vision", ["YOLO", "OpenCV", "Object Detection", "Object Tracking"]],
  ["Generative AI", ["Ollama", "RAG", "FAISS", "Whisper", "Local LLMs"]],
  ["Backend", ["FastAPI", "Node.js", "Python"]],
  ["Frontend", ["React", "TypeScript", "JavaScript", "Next.js"]],
  ["Data", ["MongoDB", "MySQL", "SQLite", "PostgreSQL"]],
  ["Tools", ["Git", "GitHub", "VS Code", "Jupyter", "Colab", "Docker", "Vercel"]],
] as const;

const projects = [
  { n: "01", mark: "CV", title: "Department Occupancy Tracking", subtitle: "Computer Vision · Real-Time AI", description: "A camera-based monitoring system for detecting and tracking people entering and leaving a department.", image: "/images/projects/a.png", repo: "https://github.com/vigneshwar0246/dept-cam-project", tech: ["YOLO11n", "ByteTrack", "FastAPI", "MongoDB", "React"], highlights: ["YOLO11n person detection with ByteTrack multi-object tracking", "Virtual line crossing and entry / exit event counting", "Repository verified; dashboard and camera integrations remain an active implementation area"] },
  { n: "02", mark: "DT", title: "AERION", subtitle: "UAV Aero Engine Digital Twin", description: "An AI-assisted research demonstrator for UAV aero-engine health monitoring using simulated telemetry and engineering diagnostics.", image: "/images/projects/b.png", repo: "https://github.com/vigneshwar0246/Digital-twin-for-UAV-Drone", tech: ["FastAPI", "React", "Three.js", "Machine Learning"], highlights: ["Telemetry simulation, digital-twin state and mission history concepts", "Physics-informed diagnostics and experimental fault classification", "Second Prize — EXODIA 2K26; simulated and research-stage, not flight-certified"] },
  { n: "03", mark: "AI", title: "Trikon Voice AI", subtitle: "Generative AI · Speech AI", description: "A local-first voice assistant combining speech recognition, local language-model inference and speech synthesis.", image: "/images/projects/c.png", repo: "https://github.com/vigneshwar0246/trikon-ai-assistant", tech: ["Faster-Whisper", "Ollama", "Qwen 2.5 3B", "Piper TTS", "FastAPI"], highlights: ["Speech-to-text, local LLM response generation and text-to-speech", "React / TypeScript interface with conversation-focused interaction", "English and Hindi support are represented as repository scope; no unsupported wake-word claim"] },
  { n: "04", mark: "TM", title: "Tamil Mandram", subtitle: "UI/UX · Cultural Technology", description: "An interactive digital experience for exploring Tamil culture, language, heritage and traditions.", image: "/images/projects/d.png", repo: "https://github.com/vigneshwar0246/tamil-mandram-", tech: ["React", "JavaScript", "Responsive UI", "Visual Storytelling"], highlights: ["Cultural content presented through an expressive visual system", "Responsive navigation and interactive frontend details", "No AI functionality claimed; scope is cultural web experience and UI implementation"] },
  { n: "05", mark: "TF", title: "TRAFFIQ CLOUD", subtitle: "Smart Traffic · UI Designathon", description: "A smart-traffic dashboard prototype for presenting road conditions, camera views, incidents and infrastructure analytics.", image: "/images/projects/e.png", repo: "https://github.com/vigneshwar0246/ui-designathon", tech: ["React", "Dashboard UI", "Charts", "Responsive Design"], highlights: ["Traffic monitoring, road / camera interface and incident-management concepts", "Report and junction-timing interface presented as prototype UX", "FIRST PRIZE — CLOUDFEST'26; dashboard data is illustrative"] },
  { n: "06", mark: "IoT", title: "Pneumatic Cylinder Twin", subtitle: "Industrial AI · Predictive Maintenance", description: "A simulation-based digital twin demonstrator for pneumatic cylinder health monitoring and maintenance analytics.", image: "/images/projects/f.png", repo: "https://github.com/vigneshwar0246/AI-Digital-Twin-for-Pneumatic-Cylinder-Health-Monitoring", tech: ["FastAPI", "React", "MQTT", "Docker", "Anomaly Detection"], highlights: ["Pressure, temperature and position telemetry concepts", "Fault classification, health scoring and RUL estimation workflows", "Simulation-based results; physical hardware testing is not claimed"] },
  { n: "07", mark: "RD", title: "SmartRoadAI", subtitle: "Edge AI · Smart Cities", description: "A road-monitoring platform concept combining vehicle detection, traffic counting and geospatial incident reporting.", image: "/images/projects/g.png", repo: "https://github.com/vigneshwar0246/sih26124_vicky-", tech: ["YOLO", "Tracking", "Leaflet", "GPS", "Edge AI"], highlights: ["Vehicle / pedestrian detection and traffic-counting workflow", "Mobile camera, map and incident-reporting concepts", "Experimental road-condition features; no production deployment claim"] },
];

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    location: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c1 .3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />,
    code: <><path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14" /></>,
    brain: <><path d="M9.5 4.5A3 3 0 0 0 4 6v1.2a3.5 3.5 0 0 0-1 6.5V15a4 4 0 0 0 6.5 3.1V4.5ZM14.5 4.5A3 3 0 0 1 20 6v1.2a3.5 3.5 0 0 1 1 6.5V15a4 4 0 0 1-6.5 3.1V4.5Z" /><path d="M9.5 8H7M14.5 8H17M9.5 13H7M14.5 13H17" /></>,
    spark: <><path d="m12 3 1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7L12 3Z" /><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" /></>,
    close: <><path d="M6 6l12 12M18 6 6 18" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

export default function Home() {
  const [entered, setEntered] = useState(false);
  const [menu, setMenu] = useState(false);
  const [introVisible, setIntroVisible] = useState(true);
  const [introLeaving, setIntroLeaving] = useState(false);
  const introSectionRef = useRef<HTMLDivElement>(null);
  const introCopyRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [toast, setToast] = useState("");
  const [active, setActive] = useState("home");
  const [modal, setModal] = useState<number | null>(null);
  const [photoError, setPhotoError] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  const go = (id: string) => {
    setEntered(true); setMenu(false);
    window.setTimeout(() => {
      const target = document.getElementById(id);
      if (!target) return;
      history.replaceState(null, "", `#${id}`);
      if (lenisRef.current) lenisRef.current.scrollTo(target, { offset: -72, duration: 1.15 });
      else window.scrollTo({ top: Math.max(0, target.offsetTop - 72), behavior: "auto" });
    }, 1050);
  };

  // Smooth page scrolling remains independent from the intro video.
  useEffect(() => {
    const lenis = new Lenis({ autoRaf: false, anchors: true, smoothWheel: true, lerp: 0.075 });
    lenisRef.current = lenis;
    const frame = (time: number) => lenis.raf(time * 1000);
    let raf = requestAnimationFrame(function loop(time) { frame(time); raf = requestAnimationFrame(loop); });
    return () => { cancelAnimationFrame(raf); lenis.destroy(); lenisRef.current = null; };
  }, []);
  useEffect(() => {
    const cursor = document.querySelector<HTMLElement>(".cursor-dot");
    const halo = document.querySelector<HTMLElement>(".cursor-halo");
    if (!cursor || !halo || matchMedia("(pointer: coarse)").matches) return;
    let hx = 0, hy = 0, mx = 0, my = 0, frame = 0;
    const move = (e: MouseEvent) => { mx = e.clientX; my = e.clientY; cursor.style.transform = `translate(${mx}px,${my}px)`; };
    const tick = () => { hx += (mx - hx) * .14; hy += (my - hy) * .14; halo.style.transform = `translate(${hx}px,${hy}px)`; frame = requestAnimationFrame(tick); };
    addEventListener("mousemove", move); tick();
    return () => { removeEventListener("mousemove", move); cancelAnimationFrame(frame); };
  }, []);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main section[id]")
    );
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { setActive(entry.target.id); entry.target.classList.add("is-visible"); }
    }), { rootMargin: "-35% 0px -50%", threshold: 0.01 });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, [entered]);

  useEffect(() => {
    if (modal === null) return;
    document.body.classList.add("locked");
    requestAnimationFrame(() => modalRef.current?.querySelector<HTMLElement>("button")?.focus());
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setModal(null);
      if (e.key === "Tab" && modalRef.current) {
        const focusable = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'button,a,[tabindex]:not([tabindex="-1"])'
          )
        );
        if (!focusable.length) return;
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    addEventListener("keydown", onKey);
    return () => { removeEventListener("keydown", onKey); document.body.classList.remove("locked"); lastTrigger.current?.focus(); };
  }, [modal]);

  const showToast = (message: string) => { setToast(message); window.setTimeout(() => setToast(""), 3600); };
  const resume = () => {
    if (RESUME_URL) {
      const a = document.createElement("a");
      a.href = RESUME_URL;
      a.download = "Vigneshwar_T_Resume.pdf";
      a.click();
    } else {
      showToast("Resume link will be added soon. Please contact me for a copy.");
    }
  };
  const backToPortal = () => {
    setEntered(false); setMenu(false); setModal(null);
    history.replaceState(null, "", `${location.pathname}${location.search}`);
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true });
    else window.scrollTo({ top: 0, behavior: "auto" });
    window.setTimeout(() => document.querySelector<HTMLElement>(".key-portfolio")?.focus(), 250);
  };
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget, data = new FormData(form);
    const name = String(data.get("name") || "").trim(), email = String(data.get("email") || "").trim(), message = String(data.get("message") || "").trim();
    const errors: Record<string, string> = {};
    if (name.length < 2) errors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email address.";
    if (message.length < 10) errors.message = "Please write at least 10 characters.";
    form.querySelectorAll<HTMLElement>(".field-error").forEach(x => x.textContent = "");
    form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input,textarea").forEach(x => x.removeAttribute("aria-invalid"));
    const first = Object.keys(errors)[0];
    Object.entries(errors).forEach(([key, value]) => { form.querySelector<HTMLElement>(`#${key}-error`)!.textContent = value; (form.elements.namedItem(key) as HTMLElement).setAttribute("aria-invalid", "true"); });
    if (first) return (form.elements.namedItem(first) as HTMLElement).focus();
    const subject = `Portfolio enquiry from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:vigneshwar0246@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    form.reset();
  };

  return <>
    {introVisible && (
      <section ref={introSectionRef} className={`cinematic-intro ${introLeaving ? "is-leaving" : ""}`} aria-label="Cinematic introduction">
        <div className="cinematic-intro-sticky">
          <video src="/videos/intro.mp4" autoPlay muted playsInline preload="auto" onEnded={() => { setIntroLeaving(true); window.setTimeout(() => setIntroVisible(false), 700); }} aria-hidden="true" />
          <div className="intro-shade" aria-hidden="true" />
          <div ref={introCopyRef} className="intro-copy">
            <p className="intro-line intro-overline">VIGNESHWAR T. AI / ML DEVELOPER</p>
            <h1 className="intro-line">Building intelligent<br /><i>systems through code.</i></h1>
            <p className="intro-line intro-caption">MACHINE LEARNING <span>·</span> DATA <span>·</span> SOFTWARE</p>
          </div>
          <span className="intro-index" aria-hidden="true">INTRO / 01&nbsp;&nbsp; PLAYING</span>
        </div>
      </section>
    )}
    <div className="cursor-dot" /><div className="cursor-halo" />
    <a className="skip" href="#home">Skip to content</a>
    <div className={`portal key-portal ${entered ? "portal--open" : ""}`} aria-hidden={entered}>
      <div className="portal-noise" /><div className="blur-word word-one">THINK</div><div className="blur-word word-two">BUILD</div>
      <div className="portal-top"><span className="mini-logo"><i /><i /><i /><i /></span><span>VIGNESHWAR T · AI / ML</span><span className="top-links">PROJECTS&nbsp;&nbsp;&nbsp; ABOUT&nbsp;&nbsp;&nbsp; CONTACT</span></div>
      <div className="portal-scene">
        <div className="deck-shadow" />
        <div className="key-deck" onMouseMove={e => {
          const box = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty("--deck-y", `${((e.clientX - box.left) / box.width - .5) * 10}deg`);
          e.currentTarget.style.setProperty("--deck-x", `${-((e.clientY - box.top) / box.height - .5) * 10}deg`);
        }} onMouseLeave={e => { e.currentTarget.style.setProperty("--deck-y", "-18deg"); e.currentTarget.style.setProperty("--deck-x", "54deg"); }}>
          <div className="deck-bed" />
          <a className="keycap key-portfolio" href="#home" onClick={() => setEntered(true)}><small>01</small><strong>PORTFOLIO</strong><span>OPEN</span></a>
          <a className="keycap key-about" href="#about" onClick={() => setEntered(true)}><small>02</small><strong>ABOUT</strong><span>PROFILE</span></a>
          <a className="keycap key-work" href="#projects" onClick={() => setEntered(true)}><small>03</small><strong>PROJECTS</strong><span>WORK</span></a>
          <a className="keycap key-contact" href="#contact" onClick={() => setEntered(true)}><small>04</small><strong>CONTACT</strong><span>CONNECT</span></a>
        </div>
      </div>
      <p className="portal-hint">Choose a key · every key opens a different destination</p>
    </div>

    <header className="site-header"><a className="brand" href="#home" aria-label="Vigneshwar T home">VIGNESHWAR <em>T.</em></a>
      <button className="portal-back-btn" onClick={backToPortal} aria-label="Return to the four-key button menu">← Back</button>
      <nav className={menu ? "nav-open" : ""} aria-label="Main navigation">{["home", "about", "skills", "projects", "education", "experience", "achievements", "contact"].map(id => <a key={id} className={active === id ? "active" : ""} href={`#${id}`} onClick={() => setMenu(false)}>{id}</a>)}</nav>
      <button className="resume-btn" onClick={resume}>Resume <Icon name="arrow" size={16} /></button><button className="menu-btn" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Toggle navigation"><Icon name={menu ? "close" : "menu"} /></button>
    </header>

    <main className={entered ? "site-entered" : ""}>
      <section id="home" className="hero reveal"><div className="hero-copy"><div className="eyebrow"><span /> OPEN TO BUILDING INTELLIGENT SYSTEMS</div><p className="kicker">AI & MACHINE LEARNING ENGINEER</p><h1>Intelligence, built for <i>real life.</i></h1><p className="hero-text">I design and ship practical systems across Computer Vision, Generative AI, Digital Twins and full-stack engineering.</p><div className="hero-actions"><button className="primary" onClick={() => go("projects")}>View projects <Icon name="arrow" /></button><button className="secondary" onClick={() => go("contact")}>Contact me</button></div><div className="hero-meta"><span><Icon name="location" size={17} /> Erode, Tamil Nadu, India</span><span className="social-row"><a className="social-chip" href={socials.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a><a className="social-chip" href={socials.leetcode} target="_blank" rel="noopener noreferrer">LeetCode ↗</a><a className="social-chip" href={socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></span></div></div>
        <InteractiveIDCard />
      </section>

      <section id="about" className="section reveal"><SectionHead index="01" label="About me" title={<>Curious mind.<br /><i>Practical builder.</i></>} /><div className="about-grid"><p className="lead">I am an AI & Machine Learning undergraduate passionate about developing data-driven applications and intelligent software systems. I enjoy solving real-world problems using machine learning, natural language processing, software engineering, and emerging AI technologies. I continuously work to strengthen my problem-solving, data structures, algorithms, and development skills.</p><div className="about-cards">{[["brain", "AI & Machine Learning", "Building data-driven models and intelligent applications."], ["code", "Full-Stack Development", "Creating responsive experiences with modern web technologies."], ["spark", "Problem Solving", "Strengthening algorithms and analytical thinking through practice."]].map(x => <article key={x[1]} className="mini-card tilt-card"><Icon name={x[0]} /><h3>{x[1]}</h3><p>{x[2]}</p></article>)}</div></div></section>

      <section id="skills" className="section reveal"><SectionHead index="02" label="Capabilities" title={<>Technical <i>toolkit.</i></>} /><div className="skills-grid">{skillGroups.map(([name, skills], i) => <article className="skill-card tilt-card" key={name}><div className="skill-top"><span>0{i + 1}</span><h3>{name}</h3></div><div className="chips">{skills.map(s => <span key={s}>{s}</span>)}</div></article>)}</div></section>

      <section id="projects" className="section projects reveal"><SectionHead index="03" label="Selected work" title={<>Featured <i>projects.</i></>} /><p className="section-intro">Seven repository-backed explorations across vision, voice, digital twins, culture and smart-city systems.</p><div className="project-list">{projects.map((p, i) => <article className="project-card tilt-card" key={p.n}><div className="project-visual"><img src={p.image} alt={`${p.title} project illustration`} /></div><div className="project-content"><div className="project-no">PROJECT / {p.n}</div><h3>{p.title}</h3><p className="project-sub">{p.subtitle}</p><p>{p.description}</p><div className="chips compact">{p.tech.slice(0, 4).map(t => <span key={t}>{t}</span>)}</div><div className="project-actions"><button onClick={e => { lastTrigger.current = e.currentTarget; setModal(i); }}>Explore details <Icon name="arrow" /></button><a href={p.repo} target="_blank" rel="noopener noreferrer">GitHub ↗</a></div></div></article>)}</div></section>

      <section id="education" className="section reveal"><SectionHead index="04" label="Learning path" title={<>Education <i>timeline.</i></>} /><div className="timeline">{[["2028", "Kongu Engineering College, Erode", "B.Tech - Artificial Intelligence & Machine Learning", "CGPA: 7.94/10 · Expected graduation: 2028"], ["2024", "Maharishi International Residential School, Sriperumbudur", "CBSE Class XII", "68%"], ["2022", "Maharishi International Residential School, Sriperumbudur", "CBSE Class X", "72%"]].map((e, i) => <article key={e[0]} className="timeline-item"><span className="timeline-year">{e[0]}</span><div><small>{i === 0 ? "CURRENT" : "ACADEMIC"}</small><h3>{e[1]}</h3><p>{e[2]}</p><strong>{e[3]}</strong></div></article>)}</div></section>

      <section id="experience" className="section reveal"><SectionHead index="05" label="Experience" title={<>Research-minded.<br /><i>Builder-led.</i></>} /><div className="experience-card"><span className="section-tag">07 DEC 2026 — PRESENT</span><h3>Trikon Software Labs LLP</h3><p className="project-sub">AI Intern</p><p>Artificial Intelligence and Machine Learning research and development, with a focus on model evaluation, implementation and building AI-powered applications.</p><div className="chips compact"><span>AI / ML R&amp;D</span><span>Model evaluation</span><span>Applied systems</span></div></div></section>

      <section id="achievements" className="section reveal"><SectionHead index="06" label="Recognition" title={<>Achievements & <i>recognition.</i></>} /><div className="certificate-grid">{[["Screenshot 2026-11-30 213632.png", "TECHVORTEX&apos;26", "First Prize — 24-Hour Hackathon"], ["Screenshot 2026-11-30 215308.png", "CLOUDFEST&apos;26", "First Prize — UI Designathon"], ["Screenshot 2026-11-30 224838.png", "EXODIA 2K26", "Second Prize — Project Presentation"]].map(([image, title, caption], i) => <article className="certificate-card" key={title}><div className="certificate-image"><img src={`/images/certificates/${image}`} alt={`${title} certificate`} /></div><small>0{i + 1}</small><h3 dangerouslySetInnerHTML={{ __html: title }} /><p>{caption}</p><a className="certificate-download" href={`/images/certificates/${image}`} download>Download certificate ↓</a></article>)}</div></section>

      <section id="contact" className="section contact reveal"><div className="contact-copy"><span className="section-tag">07 / CONTACT</span><h2>Let&apos;s build something <i>meaningful.</i></h2><p>Have an opportunity, project idea, or collaboration in mind? Feel free to reach out.</p><div className="contact-links"><a href="mailto:vigneshwar0246@gmail.com"><Icon name="mail" />vigneshwar0246@gmail.com</a><a href="tel:+916381059809"><Icon name="phone" />+91 63810 59809</a><span><Icon name="location" />Erode, Tamil Nadu, India</span></div><div className="social-row large"><a href={socials.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a></div></div>
        <form className="contact-form" onSubmit={submit} noValidate><label>Name<input name="name" maxLength={80} autoComplete="name" aria-describedby="name-error" required /><small id="name-error" className="field-error" /></label><label>Email<input name="email" type="email" maxLength={120} autoComplete="email" aria-describedby="email-error" required /><small id="email-error" className="field-error" /></label><label>Message<textarea name="message" rows={5} maxLength={1000} aria-describedby="message-error" required /><small id="message-error" className="field-error" /></label><button className="primary" type="submit">Send message <Icon name="arrow" /></button><p className="privacy">Submitting opens your email app with the message addressed to <a href="mailto:vigneshwar0246@gmail.com">vigneshwar0246@gmail.com</a>.</p></form>
      </section>
    </main>

    <footer><a className="brand" href="#home">VIGNESHWAR <em>T.</em></a><p>Designed and built by Vigneshwar T. · {new Date().getFullYear()}</p><button onClick={() => scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}>Back to top ↑</button></footer>
    {modal !== null && <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && setModal(null)}><div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" ref={modalRef}><button className="modal-close" onClick={() => setModal(null)} aria-label="Close project details"><Icon name="close" /></button><span className="section-tag">PROJECT / {projects[modal].n}</span><h2 id="modal-title">{projects[modal].title}</h2><p>{projects[modal].description}</p><h3>Key contributions</h3><ul>{projects[modal].highlights.map(h => <li key={h}>{h}</li>)}</ul><div className="chips">{projects[modal].tech.map(t => <span key={t}>{t}</span>)}</div><p className="repo-note">Repository link can be added when this project is published.</p></div></div>}
    <div className={`toast ${toast ? "show" : ""}`} role="status" aria-live="polite">{toast}</div><noscript><div className="noscript">JavaScript is needed for the 3D entrance and project dialogs.</div></noscript>
  </>;
}

function InteractiveIDCard() {
  const [flipped, setFlipped] = useState(false);
  const cardRef = useRef<HTMLButtonElement>(null);
  const strapRef = useRef<HTMLSpanElement>(null);
  const connectorRef = useRef<HTMLSpanElement>(null);
  const dragRef = useRef({ active: false, moved: false, lastX: 0, lastTime: 0, interactionUntil: 0 });
  const physicsRef = useRef({ angle: 0, velocity: 1.6, startedAt: 0 });
  const flipRef = useRef({ angle: 0, target: 0, velocity: 0 });

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    physicsRef.current.startedAt = performance.now();
    const tick = (time: number) => {
      const physics = physicsRef.current;
      const elapsed = time - physics.startedAt;
      if (!dragRef.current.active && !reducedMotion) {
        const entrance = elapsed < 4800;
        if (entrance) {
          physics.velocity += -physics.angle * 0.009;
          physics.velocity *= 0.974;
        } else {
          const idleTarget = Math.sin(time / 1500) * 7.6 + Math.sin(time / 2650) * 2.2;
          physics.velocity += (idleTarget - physics.angle) * 0.0048;
          physics.velocity *= 0.946;
        }
        physics.angle += physics.velocity;
      }
      const maxAngle = performance.now() < dragRef.current.interactionUntil ? 60 : (reducedMotion ? 11 : (elapsed < 4800 ? 50 : 11));
      physics.angle = Math.max(-maxAngle, Math.min(maxAngle, physics.angle));
      if (Math.abs(physics.angle) >= maxAngle && Math.sign(physics.velocity) === Math.sign(physics.angle)) physics.velocity = 0;
      const flip = flipRef.current;
      const flipDelta = flip.target - flip.angle;
      flip.velocity += flipDelta * 0.012;
      flip.velocity *= 0.78;
      flip.angle += flip.velocity;
      if (Math.abs(flipDelta) < 0.2 && Math.abs(flip.velocity) < 0.2) { flip.angle = flip.target; flip.velocity = 0; }
      cardRef.current?.style.setProperty("transform", `rotateZ(${physics.angle}deg) rotateY(${flip.angle}deg)`);
      const wobble = Math.sin(time / 420) * 0.12;
      strapRef.current?.style.setProperty("transform", `translateX(-50%) rotateZ(${physics.angle * 0.45 + wobble}deg)`);
      connectorRef.current?.style.setProperty("transform", `translateX(-50%) rotateZ(${physics.angle * 0.75 + wobble * 0.5}deg)`);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const onPointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
    const drag = dragRef.current;
    drag.active = true; drag.moved = false; drag.lastX = event.clientX; drag.lastTime = performance.now();
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!drag.active) return;
    event.preventDefault();
    const now = performance.now(); const dt = Math.max(8, now - drag.lastTime);
    const dx = event.clientX - drag.lastX;
    if (Math.abs(dx) > 3) drag.moved = true;
    const physics = physicsRef.current;
    physics.angle = Math.max(-60, Math.min(60, physics.angle + dx * 0.36));
    physics.velocity = Math.max(-2.5, Math.min(2.5, (dx / dt) * 0.36 * 16));
    drag.interactionUntil = now + 2400;
    drag.lastX = event.clientX; drag.lastTime = now;
  };
  const onPointerUp = (event: React.PointerEvent<HTMLButtonElement>) => {
    dragRef.current.active = false;
    event.currentTarget.releasePointerCapture?.(event.pointerId);
  };
  const onClick = () => {
    if (dragRef.current.moved) { dragRef.current.moved = false; return; }
    flipRef.current.target = flipRef.current.target === 0 ? 180 : 0;
    setFlipped(value => !value);
  };
  return <div className="id-card-stage">
      <span ref={strapRef} className="id-strap" aria-hidden="true" />
      <span ref={connectorRef} className="id-tag-connector" aria-hidden="true"><span className="id-tag-hole" /></span>
      <button ref={cardRef} className="id-card" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp} onClick={onClick} aria-label={flipped ? "Show front of ID card" : "Show back of ID card"}>
        <span className="id-card-face id-card-front"><span className="card-corner">VT / 026</span><span className="card-status">AVAILABLE TO BUILD</span><div className="id-photo"><img src="/images/profile/vicky1.jpeg" alt="Vigneshwar" /></div><span className="id-name">Vigneshwar</span><span className="id-role">AI &amp; Machine Learning Engineer</span><span className="id-footer">COMPUTER VISION · GEN AI · DIGITAL TWINS</span></span>
        <span className="id-card-face id-card-back"><span className="card-corner">PORTFOLIO / 01</span><span className="back-dragon" aria-hidden="true" /><span className="id-back-title">SYSTEMS<br /><i>with purpose.</i></span><p>I build practical intelligent systems across perception, language and engineering workflows.</p><div className="id-back-grid"><span>VISION</span><span>LLMs</span><span>FULL-STACK</span><span>SIMULATION</span></div><span className="id-footer">github.com/vigneshwar0246</span></span>
      </button>
    <span className="id-card-hint">CLICK TO FLIP / MOVE TO TILT</span>
  </div>;
}

function SectionHead({ index, label, title }: { index: string; label: string; title: ReactNode }) { return <div className="section-head"><span className="section-tag">{index} / {label}</span><h2>{title}</h2></div>; }


