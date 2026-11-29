import { useEffect, useRef, useState } from "react";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  Code2, Gamepad2, Box, Palette, GraduationCap, MapPin, Sparkles,
  ExternalLink, Layers3, Plus, Minus, Check, Copy, ArrowUp
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

import { profile } from "./profile";

const roles = ["Computer Science Student", "Developer & Problem Solver", "Game Dev Enthusiast", "3D Creative Explorer"];

const skills = [
  {
    title: "Programming",
    subtitle: "Building the logic",
    items: ["C", "C++", "Python", "Java"],
    icon: Code2,
    number: "01",
  },
  {
    title: "Game development",
    subtitle: "Making ideas playable",
    items: ["Godot", "GDScript", "Game mechanics"],
    icon: Gamepad2,
    number: "02",
  },
  {
    title: "3D & creative",
    subtitle: "Designing digital worlds",
    items: ["Blender", "3D modelling", "Animation"],
    icon: Box,
    number: "03",
  },
  {
    title: "Web development",
    subtitle: "Creating websites",
    items: ["HTML", "CSS"],
    icon: Palette,
    number: "04",
  },
];

const projects = [
  {
    number: "01",
    type: "GAME DEVELOPMENT",
    title: "Temple Runner — Color Theory Game",
    description: "A 3D runner game concept built around three-lane movement, jumping, obstacles and colour-changing gates. Created with Godot and Blender.",
    stack: ["Godot", "GDScript", "Blender"],
    image: "/images/temple-runner.png",
    link: "",
    linkLabel: "Explore project",
    theme: "temple",
    focus: "Movement, feedback & colour",
    idea: "Explore how colour-changing gates can become part of a three-lane runner. The design connects obstacle navigation with quick visual decisions.",
    next: "Add a playable build, record a short gameplay clip, and document how lane switching and colour matching work.",
  },
  {
    number: "02",
    type: "PYTHON / COMPUTER VISION",
    title: "Automated Meter Reading Fraud Detector",
    description: "A project exploring automated reading of meter displays and the identification of suspicious or inconsistent readings using image-processing workflows.",
    stack: ["Python", "Image processing", "Computer vision"],
    image: "/images/meter-reading.png",
    link: "",
    linkLabel: "Explore project",
    theme: "meter",
    focus: "Images, readings & consistency",
    idea: "Explore a workflow that turns a meter image into a reading, then highlights inconsistencies for review. A flagged reading is a prompt to investigate, not proof of fraud.",
    next: "Publish sample inputs, explain the image-processing pipeline, and evaluate reading accuracy on a labelled test set.",
  },
];

const navItems = [
  ["About", "#about"], ["Expertise", "#skills"], ["Projects", "#projects"], ["Creative", "#creative"], ["Contact", "#contact"],
];

function Header() {
  const [active, setActive] = useState("#home");
  const toggleRef = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(`#${entry.target.id}`); });
    }, { rootMargin: "-15% 0px -55% 0px" });
    document.querySelectorAll("main section[id]").forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const close = event => { if (event.key === "Escape") { setOpen(false); toggleRef.current?.focus(); } };
    const desktop = window.matchMedia("(min-width: 761px)");
    const resize = () => { if (desktop.matches) setOpen(false); };
    document.addEventListener("keydown", close);
    desktop.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); desktop.removeEventListener("change", resize); };
  }, [open]);
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Sk Zaid home">SZ<span>.</span></a>
      <nav id="main-navigation" className={open ? "nav nav-open" : "nav"} aria-label="Main navigation">
        {navItems.map(([label, href]) => (
          <a key={href} href={href} aria-current={active === href ? "location" : undefined} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Let's talk <ArrowUpRight size={14} /></a>
      </nav>
      <button ref={toggleRef} aria-controls="main-navigation" className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

function HeroCanvas({ paused }) {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let raf = 0;
    let pointer = { x: 0.5, y: 0.5 };
    const particles = Array.from({ length: 58 }, (_, i) => ({
      x: Math.random(), y: Math.random(), radius: Math.random() * 1.5 + 0.35,
      speed: Math.random() * 0.00018 + 0.00005, phase: i,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height);
      const glow = ctx.createRadialGradient(
        width * (0.72 + (pointer.x - 0.5) * 0.1), height * 0.42, 0,
        width * 0.72, height * 0.42, width * 0.64
      );
      glow.addColorStop(0, "rgba(64, 108, 255, .18)");
      glow.addColorStop(0.48, "rgba(117, 74, 220, .08)");
      glow.addColorStop(1, "rgba(7, 10, 19, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      particles.forEach((p) => {
        const x = p.x * width + Math.sin(time * p.speed + p.phase) * 10;
        const y = ((p.y * height - time * p.speed * 15) % height + height) % height;
        ctx.beginPath();
        ctx.arc(x, y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(174, 194, 255, .52)";
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };

    const onMove = (event) => {
      pointer = { x: event.clientX / window.innerWidth, y: event.clientY / window.innerHeight };
    };

    resize();
    const animate = () => { cancelAnimationFrame(raf); if (paused || document.hidden) drawStill(); else raf = requestAnimationFrame(draw); };
    const drawStill = () => { draw(0); cancelAnimationFrame(raf); };
    animate();
    document.addEventListener("visibilitychange", animate);
    const onResize = () => { resize(); if (paused) drawStill(); };
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", animate);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [paused]);

  return <canvas className="hero-canvas" ref={canvasRef} aria-hidden="true" />;
}

function HeroVisual() {
  return (
    <div className="hero-visual" aria-label="Abstract animated technology-inspired artwork">
      <div className="visual-glow" />
      <div className="visual-grid" />
      <div className="visual-ring ring-one" />
      <div className="visual-ring ring-two" />
      <div className="visual-ring ring-three" />
      <div className="visual-core"><span>SZ</span><i /></div>
      <div className="visual-chip chip-code"><Code2 size={15} /><span>CODE</span></div>
      <div className="visual-chip chip-3d"><Box size={15} /><span>CREATE</span></div>
      <div className="visual-chip chip-game"><Gamepad2 size={15} /><span>PLAY</span></div>
      <div className="visual-caption"><span className="caption-line" /> DIGITAL CRAFT / 2026</div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading" data-reveal>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function ProjectPreview({ project }) {
  const [failed, setFailed] = useState(false);
  return <div className="project-visual">
    {!failed && <img src={project.image} loading="lazy" width="800" height="600" alt={`${project.title} screenshot`} onError={() => setFailed(true)} />}
    <div className={`concept concept-${project.theme}`} aria-label={`${project.title}: illustrative concept, not a project screenshot`}>
      {project.theme === "temple" ? <><div className="concept-sun" /><div className="runner-track"><i /><i /><i /></div><div className="runner-gate" /><div className="runner-player" /><span className="concept-word">CHOOSE<br />YOUR COLOUR.</span><span className="concept-code">01 / INTERACTIVE WORLDS</span></> : <><div className="meter-top"><span className="status-dot" /> VISION LAB <span>02</span></div><div className="meter-display"><small>READING / CONCEPT</small><strong>0 2 8 4 7</strong><span>kWh</span></div><div className="meter-chart">{[25,43,34,60,46,72,55,89,65,52,78,95].map((h,i)=><i key={i} style={{height:`${h}%`}} />)}</div><div className="meter-bottom"><span>CAPTURE → READ → REVIEW</span><span>PYTHON</span></div></>}
      <span className="concept-label">ILLUSTRATIVE CONCEPT</span>
    </div>
  </div>;
}

function ContactLinks() {
  const [status, setStatus] = useState("");
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setStatus("Email copied"); }
    catch { setStatus("Copy unavailable. Select the email address to copy it."); }
  };
  return <div className="contact-bottom" data-reveal>
    <div className="contact-main"><span className="eyebrow">START A CONVERSATION</span>
      {profile.email ? <><a className="email-link" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight /></a><button className="copy-email" onClick={copy}>{status === "Email copied" ? <Check size={14}/> : <Copy size={14}/>} Copy email</button></> : <p className="contact-pending">Contact details coming soon.</p>}
      <span className="copy-status" role="status">{status}</span>
    </div>
    <div className="social-links">
      {profile.github && <a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>}
      {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>}
      {profile.email && <a href={`mailto:${profile.email}`}><Mail size={18} /> Email</a>}
    </div>
  </div>;
}

function App() {
  const [accent, setAccent] = useState(() => { try { return ["blue", "mint", "violet"].includes(localStorage.getItem("sz-accent")) ? localStorage.getItem("sz-accent") : "blue"; } catch { return "blue"; } });
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [motionPaused, setMotionPaused] = useState(false);
  const paused = reducedMotion || motionPaused;
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.accent = accent;
    try { localStorage.setItem("sz-accent", accent); } catch { /* Private browsing can block persistence. */ }
  }, [accent]);
  useEffect(() => { document.documentElement.dataset.motion = paused ? "paused" : "running"; }, [paused]);

  const [roleIndex, setRoleIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setRoleIndex((current) => (current + 1) % roles.length), 2800);
    return () => window.clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  useEffect(() => {
    if (paused) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        intro
          .from(".hero-copy .intro-item", { y: 26, opacity: 0, duration: 0.75, stagger: 0.11, clearProps: "all" })
          .from(".hero-visual", { y: 35, scale: 0.94, opacity: 0, duration: 1.1 }, "-=0.75");

        gsap.utils.toArray("[data-reveal]").forEach((element) => {
          gsap.fromTo(element, { y: 34, opacity: 0 }, {
            y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 87%", once: true },
          });
        });

        gsap.from(".skill-card", {
          y: 32, opacity: 0, duration: 0.72, stagger: 0.12, ease: "power3.out",
          scrollTrigger: { trigger: ".skill-grid", start: "top 82%", once: true },
        });

        gsap.from(".project-card", {
          y: 45, opacity: 0, duration: 0.85, stagger: 0.18, ease: "power3.out",
          scrollTrigger: { trigger: ".projects-list", start: "top 82%", once: true },
        });

        gsap.to(".hero-visual", {
          yPercent: 9, ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
        });
      });
      return () => context.revert();
    });
    return () => media.revert();
  }, [paused]);

  return (
    <>
      <div className="scroll-progress" style={{ transform: `scaleX(${scrollProgress / 100})` }} />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <section className="hero" id="home">
          <HeroCanvas paused={paused} />
          <div className="hero-grid" />
          <div className="hero-layout">
            <div className="hero-copy">
              <div className="availability intro-item"><span className="status-dot" /> AVAILABLE FOR LEARNING & COLLABORATION</div>
              <p className="hero-kicker intro-item">HELLO, I'M</p>
              <h1 className="intro-item">Sk Zaid<span className="blue-dot">.</span></h1>
              <div className="role-line intro-item"><span className="role-prefix">I'M A</span><span className="rotating-role" key={roleIndex}>{roles[roleIndex]}</span></div>
              <p className="hero-description intro-item">I build at the intersection of software, interactive experiences and 3D creativity — turning curiosity into things people can explore.</p>
              <div className="hero-actions intro-item">
                <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
                <a className="text-link" href="#about">Get to know me <ArrowDown size={15} /></a>
              </div>
              <div className="hero-meta intro-item"><span><MapPin size={14} /> Dehradun, India</span><i /> <span><GraduationCap size={15} /> B.Tech CSE · UPES</span></div>
            </div>
            <HeroVisual />
          </div>
          <div className="appearance-controls" aria-label="Appearance controls"><span>MAKE IT YOURS</span><div className="accent-options">{["blue", "mint", "violet"].map(color => <button key={color} className={`accent-swatch swatch-${color}`} aria-label={`Use ${color} accent`} aria-pressed={accent === color} onClick={() => setAccent(color)} />)}</div><button className="motion-control" disabled={reducedMotion} aria-pressed={paused} onClick={() => setMotionPaused(v => !v)}>{paused ? "Motion off" : "Pause motion"}</button></div>
          <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
          <span className="hero-index">PORTFOLIO / 2026</span>
        </section>

        <div className="discipline-strip" aria-label="Areas of interest"><span>CODE WITH PURPOSE</span><i>✳</i><span>BUILD TO LEARN</span><i>✳</i><span>CREATE TO EXPLORE</span><i>✳</i><span>STAY CURIOUS</span></div>
        <section className="section about-section" id="about">
          <SectionHeading eyebrow="01 / A LITTLE ABOUT ME" title={<>Curiosity turns<br /><span className="muted-heading">into creation.</span></>} description="A little about the person behind the projects." />
          <div className="about-grid">
            <div className="about-copy" data-reveal>
              <p className="large-copy">I'm a Computer Science and Engineering student at <strong>UPES, Dehradun</strong>, interested in creating useful software and immersive digital experiences.</p>
              <p>I enjoy learning by building — from programming fundamentals and problem-solving to game development, 3D environments and creative experiments. I believe every project is an opportunity to understand something new.</p>
              <a className="inline-link" href="#contact">Let's connect <ArrowUpRight size={15} /></a>
            </div>
            <div className="about-facts" data-reveal>
              <div className="fact"><GraduationCap /><div><span>EDUCATION</span><strong>B.Tech — Computer Science & Engineering</strong><small>UPES, Dehradun</small></div></div>
              <div className="fact"><MapPin /><div><span>LOCATION</span><strong>Dehradun, India</strong><small>Originally from West Bengal</small></div></div>
              <div className="fact"><Sparkles /><div><span>INTERESTS</span><strong>Software · Games · 3D</strong><small>Always exploring new tools</small></div></div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <SectionHeading eyebrow="02 / WHAT I WORK WITH" title="Skills & interests" description="A growing toolkit. I focus on learning the fundamentals and applying them through projects." />
          <div className="skill-grid">
            {skills.map(({ title, subtitle, items, icon: Icon, number }) => (
              <article className="skill-card" key={title}>
                <div className="skill-card-top"><div className="skill-icon"><Icon size={21} /></div><span className="skill-number">{number}</span></div>
                <h3>{title}</h3>
                <p>{subtitle}</p>
                <div className="skill-tags">{items.map((item) => <span key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <SectionHeading eyebrow="03 / SELECTED WORK" title="Things I've built" description="A selection of projects that reflect my interests in programming, interactive systems and creative technology." />
          <div className="projects-list">
            {projects.map((project) => (
              <article className={`project-card project-${project.theme}`} key={project.number}>
                <ProjectPreview project={project} />
                <div className="project-info">
                  <span className="eyebrow">{project.number} / {project.type}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                  <div className="project-focus"><span>EXPLORING</span>{project.focus}</div>
                  <details className="project-details" onToggle={() => ScrollTrigger.refresh()}><summary>Inside the project <Plus size={15} className="details-plus"/><Minus size={15} className="details-minus"/></summary><div><h4>The idea</h4><p>{project.idea}</p><h4>Next milestone</h4><p>{project.next}</p></div></details>
                  {project.link && <a className="inline-link" href={project.link} target="_blank" rel="noreferrer">{project.linkLabel} <ExternalLink size={14} /></a>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section creative-section" id="creative">
          <div className="creative-panel" data-reveal>
            <div className="creative-copy">
              <span className="eyebrow">04 / BEYOND THE CODE</span>
              <h2>Making ideas<br /><span className="muted-heading">feel real.</span></h2>
              <p>I'm also exploring 3D modelling, Blender, environment design and visual storytelling. I like combining technical skills with imagination to create worlds people can experience.</p>
              <a className="button button-outline" href="#contact">Have an idea? Let's talk <ArrowUpRight size={16} /></a>
            </div>
            <div className="creative-art" aria-label="Abstract 3D-inspired decorative artwork">
              <div className="art-halo" /><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
              <div className="orb-core"><span /></div>
              <div className="art-node node-one" /><div className="art-node node-two" />
              <div className="art-caption"><Layers3 size={13} /> 3D / DESIGN / EXPERIMENT</div>
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <SectionHeading eyebrow="05 / GET IN TOUCH" title={<>Let's create<br /><span className="muted-heading">something good.</span></>} description="Have a project idea, want to collaborate, or just want to say hello? My inbox is open." />
          <ContactLinks />
        </section>
      </main>
      {scrollProgress > 15 && <a href="#home" className="back-top" aria-label="Back to top"><ArrowUp size={18}/></a>}
      <footer className="footer">
        <a className="brand" href="#home">SZ<span>.</span></a>
        <span>DESIGNED & BUILT WITH CURIOSITY</span>
        <span>© {new Date().getFullYear()} SK ZAID</span>
      </footer>
    </>
  );
}

export default App;
