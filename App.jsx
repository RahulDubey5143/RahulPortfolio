import { useEffect, useRef, useState } from "react";
import {
  Download,
  ArrowRight,
  Mail,
  Phone,
  Users,
  Wrench,
  ClipboardCheck,
  Code2,
  Database,
  Brain,
  Briefcase,
  Send,
  MessageCircle,
  Smartphone,
  Menu,
  X,
  MapPin,
  Layers,
  Activity,
  HeartHandshake,
  ShieldCheck,
  Tractor,
  Droplet,
  Factory,
  Rocket,
  Workflow,
  Sun,
  Moon,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaGooglePlay } from "react-icons/fa";
import "./App.css";

/* ------------------------------ DATA ------------------------------ */

const PROFILE = {
  firstName: "Rahul",
  lastName: "Dubey",
  role: "Android Developer",
  tagline:
    "I transform ideas into production-ready Android applications. I build fast, reliable, and user-friendly mobile experiences using clean, maintainable code and a strong focus on performance, scalability, and quality.",
  about:
    "I am an Android developer focused on building reliable, user-friendly mobile applications. With hands-on experience testing production apps across Android and iOS, I write clean, maintainable code and catch issues early, so the apps I deliver are stable, polished, and ready for real users.",
  email: "rahuldubey5143@gmail.com",
  phone: "+91 9309579769",
  phoneRaw: "919309579769",
  linkedin: "https://www.linkedin.com/in/rahul-dubey-44b220281",
  github: "https://github.com/RahulDubey5143",
  cv: "/Rahul_Dubey.Resume.pdf",
  photo: "/photo/profile.png",
  location: "Nashik, Maharashtra, India",
};

const NAV = [
  { label: "ABOUT", href: "#about" },
  { label: "SKILLS", href: "#skills" },
  { label: "PROJECTS", href: "#projects" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "CONTACT", href: "#contact" },
];

// NOTE: replace the rating with your real Play Store figure before publishing.
const STATS = [
  { value: "2+", label: "Years of experience" },
  { value: "5+", label: "Production apps shipped" },
  { value: "4.8★", label: "Average Play Store rating" },
  { value: "Kotlin", label: "Primary language" },
  { value: "KMP", label: "Cross-platform ready" },
];

const STACK = [
  {
    icon: Smartphone,
    title: "Android Development",
    items: ["Kotlin", "Java", "Android SDK", "Jetpack Compose", "XML", "MVVM", "Coroutines", "Flow", "LiveData", "Work Manager"],
  },
  {
    icon: Code2,
    title: "Cross-Platform",
    items: ["Kotlin Multiplatform (KMP)", "Compose Multiplatform", "Ktor Client", "REST API Integration"],
  },
  {
    icon: Database,
    title: "Database & Storage",
    items: ["Room Database", "SQLite", "SQL", "DataStore", "JSON Serialization", "Firebase Realtime Database"],
  },
  {
    icon: Wrench,
    title: "Tools & Technologies",
    items: ["Android Studio", "IntelliJ IDEA", "Git", "GitHub", "Postman", "Jira", "Gradle"],
  },
  {
    icon: ClipboardCheck,
    title: "Testing & Debugging",
    items: ["Unit Testing", "UI Testing", "Manual Testing", "API Testing", "Firebase Crashlytics", "Performance Monitoring"],
  },
  {
    icon: Brain,
    title: "Architecture & Concepts",
    items: ["Clean Architecture", "Dependency Injection", "Repository Pattern", "Lifecycle Management", "OOP", "Design Patterns"],
  },
  {
    icon: Workflow,
    title: "CI/CD & DevOps",
    items: ["GitHub Actions", "CI/CD Pipelines", "Automated Builds", "Gradle Build Automation", "Firebase App Distribution", "Play Store Deployment"],
  },
];

const SOFT_SKILLS = ["Communication", "Teamwork", "Problem Solving", "Analytical Thinking", "Adaptability"];

const EXPERIENCE = [
  {
    role: "Android Developer",
    company: "XPLOCC Technologies",
    period: "July 2025 – August 2026",
    points: [
      "Built and shipped production Android applications end-to-end using Kotlin and Java, from architecture through Play Store release",
      "Integrated RESTful APIs and Firebase (Authentication, Realtime Database, Firestore, Push Notifications, Crashlytics) to power core app features and real-time data sync",
      "Architected app modules using MVVM and Coroutines, replacing legacy patterns to make the codebase modular, testable, and easier to extend",
      "Improved UI responsiveness and reduced crash frequency by profiling and eliminating memory leaks and main-thread bottlenecks",
      "Partnered with backend engineers to design and ship scalable, user-facing features from API contract through production deployment",
      "Maintained code quality through peer code reviews, systematic debugging, and Git-based version control in a multi-developer team",
    ],
  },
  {
    role: "Android Developer",
    company: "Sidhman Technologies",
    period: "Jul 2024 – May 2025",
    points: [
      "Took ownership of feature development after transitioning from intern to full-time, extending MVVM architecture across new modules for consistency and maintainability",
      "Built and maintained UI components using Data Binding and Jetpack Compose, aligned with Material Design guidelines",
      "Collaborated with senior developers and designers to translate product requirements into functional Android screens",
      "Participated in code reviews and used Git for version control across a multi-developer codebase",
    ],
  },
  {
    role: "Android Developer Intern",
    company: "Sidhman Technologies",
    period: "May 2024 – Jul 2024",
    points: [
      "Worked with senior developers to build and improve Android screens in a production application.",
      "Learned and applied MVVM architecture and Data Binding while contributing to the team codebase.",
      "Used Git for version control and took part in code reviews.",
    ],
  },
];

// Projects published on Google Play are listed first (`store: true`).
const PROJECTS_RAW = [
  {
    title: "Metrics App",
    category: "Industrial · Monitoring",
    icon: Activity,
    store: false,
    text: "Developed a real-time monitoring application for a Sugar Mill to track operational metrics. Implemented alert-based push notifications with custom sounds to notify engineers of critical issues. Used Product Flavors to manage multiple app configurations.",
    tags: ["Kotlin", "XML", "MVVM", "Firebase", "REST APIs", "WorkManager", "ProductFlavors"],
  },
  {
    title: "SAK Marathi",
    category: "Matrimony · Social",
    icon: HeartHandshake,
    store: true,
    text: "A matrimony application that connects families and individuals looking for the right match. I am actively working on this project, building features and integrating APIs.",
    tags: ["Java", "XML", "MVVM", "Firebase", "REST APIs"],
    stats: { rating: "5.4", reviews: "20", downloads: "300+" },
    link: "https://play.google.com/store/apps/details?id=com.sak.marathiapplication&hl=en_IN",
  },
  {
    title: "Mitra Agro",
    category: "Agri-tech · Customer Service",
    icon: Tractor,
    store: true,
    text: "Implemented Service Request Management module for handling customer requests and complaints with real-time push notifications, automated issue routing, and production performance tracking",
    tags: ["Kotlin", "XML", "MVVM", "Firebase", "REST APIs"],
    stats: { rating: "3.8", reviews: "12", downloads: "5K+" },
    link: "https://play.google.com/store/apps/details?id=com.applicationsquare.mitracustomer&hl=en",
  },
  {
    title: "Blood Donor",
    category: "Healthcare · Social Impact",
    icon: Droplet,
    store: false,
    text: "Built a blood donor app that connects donors with people in urgent need, with location-based donor search, blood group filtering, real-time push notifications for emergency requests, and secure donor registration and profiles.",
    tags: ["Java", "XML", "Firebase", "REST APIs", "Google Maps"],
  },
  {
    title: "School Attendance App",
    category: "Education · Management",
    icon: ClipboardCheck,
    store: false,
    text: "Developed a role-based Attendance Management System with attendance tracking, student management, and leave workflow automation using Java, MVC architecture, and RESTful APIs.",
    tags: ["Java", "XML", "MVC", "REST APIs"],
  },
];

// Play Store apps first, original order preserved within each group
const PROJECTS = [...PROJECTS_RAW].sort((a, b) => Number(b.store) - Number(a.store));

/* ------------------------ SCROLL ANIMATIONS ------------------------ */

function Reveal({ variant = "up", delay = 0, once = true, className = "", children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          if (once) io.disconnect();
        } else if (!once) {
          setShown(false);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once]);

  return (
    <div
      ref={ref}
      className={`reveal reveal--${variant} ${shown ? "is-visible" : ""} ${className}`}
      style={{ "--d": `${shown ? delay : 0}ms` }}
      {...rest}
    >
      {children}
    </div>
  );
}

function ScrollProgress() {
  const barRef = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const pct = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
      if (barRef.current) barRef.current.style.transform = `scaleX(${pct})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div className="progress" ref={barRef} />;
}

// Only values like "2+" or "5" count up; anything else (e.g. "4.8★", "Kotlin") renders as-is.
function Counter({ value }) {
  const m = /^(\d+)(\+?)$/.exec(value);
  const target = m ? parseInt(m[1], 10) : 0;
  const suffix = m ? m[2] : "";
  const ref = useRef(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!m) return;
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setN(target);
      return;
    }
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const dur = 1400;
      const tick = (now) => {
        const t = Math.min((now - start) / dur, 1);
        setN(Math.round(target * (1 - Math.pow(1 - t, 3))));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [target]); // eslint-disable-line react-hooks/exhaustive-deps

  return <span ref={ref}>{m ? `${n}${suffix}` : value}</span>;
}

const TYPED_WORDS = ["Kotlin", "Jetpack Compose", "Kotlin Multiplatform", "MVVM Architecture"];

function Typewriter({ words = TYPED_WORDS }) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    let delay = del ? 45 : 90;
    if (!del && text === word) delay = 1500;
    else if (del && text === "") delay = 350;
    const t = setTimeout(() => {
      if (!del && text === word) setDel(true);
      else if (del && text === "") {
        setDel(false);
        setI((x) => x + 1);
      } else setText(del ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(t);
  }, [text, del, i, words]);

  return (
    <span className="typed">
      {text}
      <i className="caret" />
    </span>
  );
}

/* ----------------------------- 3D / FX ----------------------------- */

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Cursor spotlight + 3D tilt for every card (mouse only).
function useSpotlight() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const tilt = fine && !reducedMotion();
    let last = null;
    const reset = (el) => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };
    const onMove = (e) => {
      const card = e.target.closest ? e.target.closest(".card, .stat") : null;
      if (last && last !== card) reset(last);
      last = card;
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      if (tilt && card.matches(".card--hover, .stat")) {
        card.style.setProperty("--rx", `${((0.5 - y / r.height) * 8).toFixed(2)}deg`);
        card.style.setProperty("--ry", `${((x / r.width - 0.5) * 10).toFixed(2)}deg`);
      }
    };
    document.addEventListener("mousemove", onMove, { passive: true });
    return () => document.removeEventListener("mousemove", onMove);
  }, []);
}

// Rotating 3D particle network drawn behind the hero.
function ParticleField() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = reducedMotion();
    const count = window.innerWidth < 640 ? 45 : 90;
    const pts = Array.from({ length: count }, () => ({
      x: Math.random() * 2 - 1,
      y: Math.random() * 2 - 1,
      z: Math.random() * 2 - 1,
    }));
    let w = 0, h = 0, raf = 0, angle = 0, visible = true;

    let line = "", dot = "";
    const readColors = () => {
      const css = getComputedStyle(document.documentElement);
      line = css.getPropertyValue("--particle-line").trim();
      dot = css.getPropertyValue("--particle-dot").trim();
    };
    readColors();

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const cos = Math.cos(angle), sin = Math.sin(angle);
      const proj = pts.map((p) => {
        const x = p.x * cos - p.z * sin;
        const z = p.x * sin + p.z * cos;
        const k = 2.4 / (2.4 + z);
        return { x: w / 2 + x * k * w * 0.55, y: h / 2 + p.y * k * h * 0.5, k };
      });
      for (let i = 0; i < proj.length; i++) {
        const a = proj[i];
        for (let j = i + 1; j < proj.length; j++) {
          const b = proj[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) {
            ctx.strokeStyle = `rgba(${line}, ${(1 - d / 130) * 0.22})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = `rgba(${dot}, ${Math.min(0.75, a.k * 0.4)})`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.k * 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    const loop = () => {
      angle += 0.0012;
      if (visible) draw();
      raf = requestAnimationFrame(loop);
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };
    resize();
    window.addEventListener("resize", resize);
    const themeWatch = new MutationObserver(() => {
      readColors();
      draw();
    });
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const io = "IntersectionObserver" in window
      ? new IntersectionObserver(([e]) => (visible = e.isIntersecting))
      : null;
    io?.observe(canvas);
    if (!still) raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      themeWatch.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);
  return <canvas ref={ref} className="hero__canvas" aria-hidden="true" />;
}

// 3D phone mockup that follows the cursor.
function Phone3D() {
  const [noPhoto, setNoPhoto] = useState(false);

  const move = (e) => {
    if (e.pointerType !== "mouse" || reducedMotion()) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--px", `${(x * 26).toFixed(2)}deg`);
    e.currentTarget.style.setProperty("--py", `${(-y * 18).toFixed(2)}deg`);
  };
  const leave = (e) => {
    e.currentTarget.style.removeProperty("--px");
    e.currentTarget.style.removeProperty("--py");
  };

  return (
    <div className="hero__visual" onPointerMove={move} onPointerLeave={leave}>
      <div className="glow" />
      <div className="orbit orbit--1" />
      <div className="orbit orbit--2" />
      <div className="scene">
        <div className="phone">
          {[...Array(8)].map((_, i) => (
            <span key={i} className="phone__edge" style={{ "--z": `${-i * 2 - 2}px` }} />
          ))}
          <div className="phone__screen">
            <span className="phone__island" />
            {noPhoto ? (
              <span className="phone__initials">
                {PROFILE.firstName[0]}
                {PROFILE.lastName[0]}
              </span>
            ) : (
              <img src={PROFILE.photo} alt={`${PROFILE.firstName} ${PROFILE.lastName}`} onError={() => setNoPhoto(true)} />
            )}
            <div className="phone__caption">
              <strong>
                {PROFILE.firstName} {PROFILE.lastName}
              </strong>
              <small>{PROFILE.role}</small>
            </div>
          </div>
        </div>
        <div className="float float--1">
          <Smartphone size={20} />
          <div>Kotlin<small>Android &amp; KMP</small></div>
        </div>
        <div className="float float--2">
          <Code2 size={20} />
          <div>Jetpack Compose<small>Modern UI toolkit</small></div>
        </div>
        <div className="float float--3">
          <Layers size={20} />
          <div>MVVM<small>Clean architecture</small></div>
        </div>
      </div>
    </div>
  );
}

const SPHERE_WORDS = [
  "Kotlin", "Java", "Compose", "KMP", "Coroutines", "Flow", "MVVM", "Room", "Retrofit",
  "Firebase", "Ktor", "SQLite", "DataStore", "Gradle", "Git", "Postman", "Jira",
  "CI/CD", "WorkManager", "LiveData", "XML", "REST", "Testing", "Play Store",
];

// Draggable 3D tag sphere.
function SkillSphere() {
  const ref = useRef(null);
  useEffect(() => {
    const box = ref.current;
    const tags = Array.from(box.children);
    const n = tags.length;
    const pts = tags.map((_, i) => {
      const y = 1 - ((i + 0.5) / n) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = i * Math.PI * (3 - Math.sqrt(5));
      return [Math.cos(t) * r, y, Math.sin(t) * r];
    });
    const auto = reducedMotion() ? 0 : 0.004;
    let ax = -0.3, ay = 0, vx = 0, vy = auto, drag = null, raf = 0;

    const render = () => {
      const R = Math.min(box.clientWidth * 0.4, 230);
      const cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax);
      pts.forEach(([x, y, z], i) => {
        const x1 = x * cy + z * sy;
        const z1 = z * cy - x * sy;
        const y1 = y * cx - z1 * sx;
        const z2 = y * sx + z1 * cx;
        const k = (z2 + 2.2) / 3.2;
        const el = tags[i];
        el.style.transform = `translate(-50%, -50%) translate3d(${x1 * R}px, ${y1 * R * 0.78}px, 0) scale(${0.55 + k * 0.55})`;
        el.style.opacity = (0.2 + k * 0.8).toFixed(2);
        el.style.zIndex = Math.round(k * 100);
      });
    };
    const loop = () => {
      if (!drag) {
        ay += vy;
        ax += vx;
        vy += (auto - vy) * 0.03;
        vx *= 0.95;
      }
      render();
      raf = requestAnimationFrame(loop);
    };
    const down = (e) => {
      drag = { x: e.clientX, y: e.clientY };
      box.setPointerCapture(e.pointerId);
    };
    const move = (e) => {
      if (!drag) return;
      vy = (e.clientX - drag.x) * 0.006;
      vx = -(e.clientY - drag.y) * 0.006;
      ay += vy;
      ax += vx;
      drag = { x: e.clientX, y: e.clientY };
    };
    const up = () => (drag = null);
    box.addEventListener("pointerdown", down);
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerup", up);
    box.addEventListener("pointercancel", up);
    loop();
    return () => {
      cancelAnimationFrame(raf);
      box.removeEventListener("pointerdown", down);
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerup", up);
      box.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div className="sphere" ref={ref} aria-hidden="true">
      {SPHERE_WORDS.map((w) => (
        <span key={w}>{w}</span>
      ))}
    </div>
  );
}

function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[...SPHERE_WORDS, ...SPHERE_WORDS].map((w, i) => (
          <span key={i}>{w}</span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------ THEME ------------------------------ */

const THEME_KEY = "theme";

const savedTheme = () => {
  try {
    const t = localStorage.getItem(THEME_KEY);
    return t === "light" || t === "dark" ? t : null;
  } catch {
    return null;
  }
};

const systemTheme = () => (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

function ThemeToggle() {
  const [theme, setTheme] = useState(() => savedTheme() || systemTheme());

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Follow the OS setting until the visitor picks a theme themselves.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => !savedTheme() && setTheme(systemTheme());
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggle = (e) => {
    const next = theme === "dark" ? "light" : "dark";
    const apply = () => {
      document.documentElement.dataset.theme = next;
      setTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {
        /* storage blocked: the choice lasts for this visit only */
      }
    };
    if (!document.startViewTransition || reducedMotion()) return apply();

    // Circular reveal that grows from the button.
    const r = e.currentTarget.getBoundingClientRect();
    const root = document.documentElement;
    root.style.setProperty("--tx", `${r.left + r.width / 2}px`);
    root.style.setProperty("--ty", `${r.top + r.height / 2}px`);
    document.startViewTransition(apply);
  };

  const label = `Switch to ${theme === "dark" ? "light" : "dark"} mode`;

  return (
    <button type="button" className="theme-toggle" onClick={toggle} aria-label={label} title={label}>
      {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
}

/* --------------------------- COMPONENTS --------------------------- */

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const ids = NAV.map((n) => n.href.slice(1));
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="nav__inner">
        <a href="#top" className="logo">
          RAHUL<span>.</span>Dubey
        </a>
        <nav className="nav__links">
          {NAV.map((n) => (
            <a key={n.label} href={n.href} className={active === n.href.slice(1) ? "is-active" : ""}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="nav__cta">
          <ThemeToggle />
          <a href={PROFILE.cv} download="Rahul-Dubey-Resume.pdf" className="btn btn--primary">
            <Download size={17} /> Download CV
          </a>
          <button className="nav__burger" aria-label="Toggle menu" onClick={() => setOpen((o) => !o)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <nav className={`mobile-menu ${open ? "open" : ""}`}>
        {NAV.map((n) => (
          <a key={n.label} href={n.href} onClick={() => setOpen(false)}>
            {n.label}
          </a>
        ))}
        <a href={PROFILE.cv} download="Rahul-Dubey-Resume.pdf" onClick={() => setOpen(false)}>
          DOWNLOAD CV
        </a>
      </nav>
    </header>
  );
}

function SocialIcons({ size = 20 }) {
  return (
    <div className="socials">
      <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <FaLinkedin size={size} />
      </a>
      <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub">
        <FaGithub size={size} />
      </a>
      <a href={`mailto:${PROFILE.email}`} aria-label="Email">
        <Mail size={size} />
      </a>
      <a href={`tel:${PROFILE.phone.replace(/\s/g, "")}`} aria-label="Phone">
        <Phone size={size} />
      </a>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <ParticleField />
      <div className="container">
        <div className="hero__inner">
          <div className="hero__text">
            <span className="badge">
              <i /> Open to full-time & freelancing
            </span>
            <h1 className="hero__name">
              {PROFILE.firstName} <span className="grad-text">{PROFILE.lastName}</span>
            </h1>
            <h2 className="hero__role">
              <b>{PROFILE.role}</b> · <Typewriter />
            </h2>
            <p className="hero__tagline">{PROFILE.tagline}</p>

            <div className="hero__actions">
              <a href="#projects" className="btn btn--primary">
                View My Work <ArrowRight size={18} />
              </a>
              <a href={PROFILE.cv} download="Rahul-Dubey-Resume.pdf" className="btn btn--ghost">
                <Download size={18} /> Download CV
              </a>
            </div>

            <SocialIcons />
          </div>

          <Phone3D />
        </div>

        <div className="stats">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 100}>
              <div className="stat">
                <strong className="grad-text">
                  <Counter value={s.value} />
                </strong>
                <span>{s.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ eyebrow, children }) {
  return (
    <Reveal variant="left" className="section-title">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{children}</h2>
    </Reveal>
  );
}

function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionTitle eyebrow="About me">
          Crafting apps that feel <span className="grad-text">solid</span>
        </SectionTitle>
        <div className="about">
          <Reveal delay={100}>
            <div className="card about__text">{PROFILE.about}</div>
          </Reveal>
          <Reveal delay={200}>
            <div className="card about__facts">
              <div className="fact">
                <span className="icon-box">
                  <MapPin size={22} />
                </span>
                <div>
                  <strong>Location</strong>
                  <span>{PROFILE.location}</span>
                </div>
              </div>
              <div className="fact">
                <span className="icon-box">
                  <Briefcase size={22} />
                </span>
                <div>
                  <strong>Role</strong>
                  <span>{PROFILE.role}</span>
                </div>
              </div>
              <div className="fact">
                <span className="icon-box">
                  <Users size={22} />
                </span>
                <div>
                  <strong>Soft skills</strong>
                  <span>{SOFT_SKILLS.join(" · ")}</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function TechStack() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionTitle eyebrow="Tech stack">
          Tools I build <span className="grad-text">with</span>
        </SectionTitle>
        <Reveal variant="zoom">
          <SkillSphere />
          <p className="sphere__hint">Drag to rotate</p>
        </Reveal>
        <div className="grid grid--3">
          {STACK.map(({ icon: Icon, title, items }, i) => (
            <Reveal key={title} delay={(i % 3) * 120}>
              <article className="card card--hover card--stack">
                <span className="icon-box">
                  <Icon size={24} />
                </span>
                <h3>{title}</h3>
                <div className="chips">
                  {items.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionTitle eyebrow="Experience & training">
          My professional <span className="grad-text">journey</span>
        </SectionTitle>
        <div className="timeline">
          {EXPERIENCE.map((e, i) => (
            <Reveal key={e.role + e.company} delay={i * 120} variant="right">
              <div style={{ position: "relative" }}>
                <span className="tl-dot">
                  <Factory size={17} />
                </span>
                <article className="card card--hover card--exp">
                  <div className="exp__head">
                    <div>
                      <h3>{e.role}</h3>
                      <p className="company">{e.company}</p>
                    </div>
                    <span className="period">{e.period}</span>
                  </div>
                  <ul>
                    {e.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </article>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionTitle eyebrow="Projects">
          Apps I've <span className="grad-text">built</span>
        </SectionTitle>
        <div className="grid grid--3">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} variant="zoom" delay={i * 150}>
              <article className={`card card--hover card--project ${p.store ? "card--live" : ""}`}>
                <div className="project__top">
                  <p.icon size={56} strokeWidth={1.5} />
                  <span className={`project__badge ${p.store ? "project__badge--live" : ""}`}>
                    {p.store ? (
                      <>
                        <FaGooglePlay size={11} /> Live on Play Store
                      </>
                    ) : (
                      <>
                        <ShieldCheck size={13} /> Enterprise app
                      </>
                    )}
                  </span>
                  <span className="project__no">0{i + 1}</span>
                </div>
                <div className="project__body">
                  <span className="project__cat">{p.category}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <div className="chips">
                    {p.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  {p.stats && (
                    <div className="store-stats">
                      <div>
                        <strong>{p.stats.rating}★</strong>
                        <small>{p.stats.reviews} reviews</small>
                      </div>
                      <div>
                        <strong>{p.stats.downloads}</strong>
                        <small>Downloads</small>
                      </div>
                    </div>
                  )}
                  {p.store ? (
                    <a href={p.link} target="_blank" rel="noreferrer" className="store-btn">
                      <FaGooglePlay size={16} />
                      <span>
                        <small>Get it on</small>
                        Google Play
                      </span>
                      <ArrowRight size={16} className="store-btn__arrow" />
                    </a>
                  ) : (
                    <span className="project__private">Private client app · not publicly listed</span>
                  )}
                </div>
              </article>
            </Reveal>
          ))}

          {/* Coming soon card */}
          <Reveal variant="zoom" delay={PROJECTS.length * 150}>
            <article className="card card--hover card--project card--soon">
              <div className="project__top project__top--soon">
                <Rocket size={56} strokeWidth={1.5} />
                <span className="project__badge">
                  <i className="soon-dot" /> In development
                </span>
                <span className="project__no">0{PROJECTS.length + 1}</span>
              </div>
              <div className="project__body">
                <span className="project__cat">New project</span>
                <h3>Coming soon</h3>
                <p>
                  A new Android app is currently in the works. Check back soon for the details, or get in touch if
                  you'd like to hear more.
                </p>
                <div className="chips chips--ghost" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
                <a href="#contact" className="soon-btn">
                  <Rocket size={16} />
                  <span>
                    <small>New project</small>
                    Stay tuned
                  </span>
                  <ArrowRight size={16} className="soon-btn__arrow" />
                </a>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, _subject: `Portfolio: ${data.subject}` }),
      });
      const result = await res.json();
      if (!res.ok || String(result.success) !== "true") throw new Error("Failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="section" id="contact">
      <div className="container">
        <SectionTitle eyebrow="Contact">
          Let's build something <span className="grad-text">great</span>
        </SectionTitle>
        <div className="contact">
          <Reveal variant="left">
            <div className="card contact__panel">
              <p className="contact__lead">
                Open to Android Developer opportunities, specializing in Kotlin, Java, Jetpack Compose, and Kotlin
                Multiplatform (KMP).
              </p>

              <div className="contact__row">
                <span className="icon-box">
                  <Mail size={22} />
                </span>
                <div>
                  <strong>Email</strong>
                  <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                </div>
              </div>
              <div className="contact__row">
                <span className="icon-box">
                  <Phone size={22} />
                </span>
                <div>
                  <strong>Phone</strong>
                  <a href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}>{PROFILE.phone}</a>
                </div>
              </div>

              <hr />
              <h4>Social links</h4>
              <div className="contact__links">
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                  <FaLinkedin size={18} /> LinkedIn
                </a>
                <a href={PROFILE.github} target="_blank" rel="noreferrer">
                  <FaGithub size={18} /> GitHub
                </a>
                <a href={`mailto:${PROFILE.email}`}>
                  <Mail size={18} /> Email
                </a>
                <a href={`https://wa.me/${PROFILE.phoneRaw}`} target="_blank" rel="noreferrer">
                  <MessageCircle size={18} /> WhatsApp
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal variant="right" delay={150}>
            <form className="card form" onSubmit={handleSubmit}>
              <div className="form__row">
                <label>
                  Name *
                  <input name="name" type="text" placeholder="Your name" required />
                </label>
                <label>
                  Email *
                  <input name="email" type="email" placeholder="you@email.com" required />
                </label>
              </div>

              <label>
                Subject *
                <select name="subject" required defaultValue="Job opportunity">
                  <option>Job opportunity</option>
                  <option>Freelance / Project</option>
                  <option>Collaboration</option>
                  <option>Other</option>
                </select>
              </label>

              <label>
                Message *
                <textarea name="message" rows="5" placeholder="Write your message..." required />
              </label>

              <button type="submit" className="btn btn--primary btn--fit" disabled={status === "sending"}>
                <Send size={18} /> {status === "sending" ? "Sending..." : "Send Message"}
              </button>

              {status === "success" && <p className="form__msg form__msg--ok">Thanks! Your message was sent.</p>}
              {status === "error" && (
                <p className="form__msg form__msg--err">
                  Something went wrong. Please email me directly at {PROFILE.email}.
                </p>
              )}
              {status === "idle" && (
                <p className="form__note">
                  Your message will be submitted through FormSubmit. You can also email me directly at{" "}
                  {PROFILE.email}.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <a href="#top" className="logo logo--sm">
          Rahul<span>.</span>Dubey
        </a>
        <span className="footer__mid">Android Developer · {PROFILE.location}</span>
        <SocialIcons size={18} />
        <span className="footer__copy">© {new Date().getFullYear()} Rahul Dubey. All rights reserved.</span>
      </div>
    </footer>
  );
}

/* ------------------------------ APP ------------------------------ */

export default function App() {
  useSpotlight();
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <TechStack />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}