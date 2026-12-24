import {
  useEffect,
  useLayoutEffect,
  useCallback,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Code2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Smartphone,
} from "lucide-react";
import { PORTFOLIO } from "./data/portfolio";
import {
  HeroArtwork,
  ProjectArtwork,
  StackArtwork,
  WorkflowArtwork,
} from "./components/PortfolioArtwork";
import { GlassShatter, MjolnirButton } from "./components/MjolnirEntrance";

type EntrancePhase = "sealed" | "striking" | "shattering" | "open";

const chapters = [
  "hero",
  "about",
  "experience",
  "skills",
  ...PORTFOLIO.projects.map((p) => p.id),
  "education",
  "contact",
];
const projectDetails = [
  {
    category: "MOBILITY / CROSS-PLATFORM",
    feature: "From pickup to destination. Connected.",
    color: "#abd6ed",
  },
  {
    category: "ARTIFICIAL INTELLIGENCE / PERSONAL",
    feature: "An intelligent core. A simpler experience.",
    color: "#c1c6ea",
  },
  {
    category: "COMMUNICATION / REAL-TIME",
    feature: "Good conversations, without the wait.",
    color: "#a4d6d0",
  },
  {
    category: "HEALTHCARE / MOBILE",
    feature: "Less paperwork. More patient care.",
    color: "#c8d6e1",
  },
];

function Chapter({
  id,
  number,
  children,
  visual,
  className = "",
  style,
}: {
  id: string;
  number: string;
  children: ReactNode;
  visual: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <section
      id={`scene-${id}`}
      className={`chapter ${className}`}
      style={style}
      aria-labelledby={`title-${id}`}
    >
      <span className="chapter-node" aria-hidden="true">
        {number}
      </span>
      <div className="chapter-copy">{children}</div>
      <div className="chapter-visual">{visual}</div>
    </section>
  );
}

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const revealTarget = useRef<string | null>(null);
  const focusAfterEntrance = useRef(false);
  const focusAfterReplay = useRef(false);
  const strikeStarted = useRef(false);
  const [entrance, setEntrance] = useState<EntrancePhase>(() =>
    chapters.slice(1).some((id) => window.location.hash === `#scene-${id}`)
      ? "open"
      : "sealed",
  );
  const [activeSection, setActiveSection] = useState("hero");
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const revealed = entrance === "shattering" || entrance === "open";
  const busy = entrance === "striking" || entrance === "shattering";
  const unlocked = entrance === "open";

  const completeEntrance = useCallback(() => {
    revealTarget.current = "scene-hero";
    focusAfterEntrance.current = true;
    setEntrance("open");
  }, []);
  const revealEntrance = useCallback(() => {
    revealTarget.current = "scene-hero";
    setEntrance("shattering");
  }, []);
  const strikeGlass = useCallback(() => {
    if (strikeStarted.current) return;
    strikeStarted.current = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      completeEntrance();
    } else {
      setEntrance("striking");
    }
  }, [completeEntrance]);
  const replayEntrance = () => {
    strikeStarted.current = false;
    focusAfterEntrance.current = false;
    focusAfterReplay.current = true;
    revealTarget.current = null;
    window.history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search,
    );
    window.scrollTo({ top: 0, behavior: "instant" });
    setEntrance("sealed");
    setActiveSection("hero");
  };

  useLayoutEffect(() => {
    if (unlocked) return;
    const html = document.documentElement;
    const previousOverflow = html.style.overflow;
    const previousBehavior = html.style.scrollBehavior;
    html.style.overflow = "hidden";
    html.style.scrollBehavior = "auto";
    return () => {
      html.style.overflow = previousOverflow;
      html.style.scrollBehavior = previousBehavior;
    };
  }, [unlocked]);

  useEffect(() => {
    if (rootRef.current) rootRef.current.inert = busy;
    if (!unlocked && !busy && focusAfterReplay.current) {
      const frame = requestAnimationFrame(() => {
        rootRef.current
          ?.querySelector<HTMLButtonElement>(".mjolnir-button")
          ?.focus({ preventScroll: true });
        focusAfterReplay.current = false;
      });
      return () => cancelAnimationFrame(frame);
    }
    if (!unlocked || !focusAfterEntrance.current) return;
    const frame = requestAnimationFrame(() => {
      const heading = document.getElementById("hero-title");
      heading?.setAttribute("tabindex", "-1");
      heading?.focus({ preventScroll: true });
      focusAfterEntrance.current = false;
    });
    return () => cancelAnimationFrame(frame);
  }, [busy, unlocked]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const sections = Array.from(
      root.querySelectorAll<HTMLElement>("main section[id]"),
    ).filter((section) => section.getClientRects().length > 0);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          (entry.target as HTMLElement).dataset.inView = String(
            entry.isIntersecting,
          );
        });
      },
      { rootMargin: "80px 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    let frame = 0;
    const update = () => {
      frame = 0;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      root.style.setProperty(
        "--page-progress",
        String(scrollable > 0 ? window.scrollY / scrollable : 0),
      );
      let current = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= window.innerHeight * 0.45)
          current = section;
      }
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 4
      )
        current = sections[sections.length - 1];
      setActiveSection(current.id.replace("scene-", ""));
    };
    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    update();
    // React renders the anchor targets after the browser's initial hash lookup.
    const initialNavigation = requestAnimationFrame(() => {
      if (!revealed) return;
      const target = document.getElementById(
        revealTarget.current ?? window.location.hash.slice(1),
      );
      if (target && root.contains(target)) {
        target.scrollIntoView({ behavior: "instant", block: "start" });
        update();
      }
    });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      cancelAnimationFrame(initialNavigation);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [revealed]);

  const projectActive = PORTFOLIO.projects.some(
    (project) => project.id === activeSection,
  );

  return (
    <>
      <div className="portfolio" ref={rootRef} data-entrance={entrance}>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <div className="ambient-background" aria-hidden="true">
          <div className="ambient-orb orb-one" />
          <div className="ambient-orb orb-two" />
          <div className="background-grid" />
          <div className="fire-embers">
            {Array.from({ length: 14 }, (_, index) => (
              <span
                key={index}
                className="fire-ember"
                style={
                  {
                    "--ember-x": `${18 + ((index * 17) % 80)}%`,
                    "--ember-delay": `${-index * 1.7}s`,
                    "--ember-duration": `${10 + (index % 5) * 2}s`,
                    "--ember-drift": `${(index % 2 ? 1 : -1) * (30 + index * 7)}px`,
                  } as CSSProperties
                }
              />
            ))}
          </div>
        </div>
        <div className="reading-progress" aria-hidden="true" />
        <header className="site-header">
          <a
            className="brand"
            href="#scene-hero"
            aria-label="Sundareswaran, home"
          >
            <span className="brand-symbol">
              s<span>.</span>
            </span>
            <span>
              SUNDARESWARAN
              <span className="brand-caption">MOBILE APP DEVELOPER</span>
            </span>
          </a>
          {revealed ? (
            <>
              <nav aria-label="Main navigation" className="main-nav">
                <a
                  href="#scene-about"
                  aria-current={
                    activeSection === "about" ? "location" : undefined
                  }
                >
                  About
                </a>
                <a
                  href="#scene-experience"
                  aria-current={
                    activeSection === "experience" ? "location" : undefined
                  }
                >
                  Experience
                </a>
                <a
                  href="#scene-skills"
                  aria-current={
                    activeSection === "skills" ? "location" : undefined
                  }
                >
                  Skills
                </a>
                <a
                  href="#scene-payanam"
                  className="work-nav-link"
                  aria-current={projectActive ? "location" : undefined}
                >
                  Selected work <span>04</span>
                </a>
              </nav>
              <a className="header-contact" href="#scene-contact">
                Let’s talk <ArrowUpRight size={16} />
              </a>
            </>
          ) : (
            <>
              <span className="entrance-header-note">
                <span /> A little craft. A lot of possibility.
              </span>
              <button
                type="button"
                className="skip-entrance"
                onClick={completeEntrance}
                disabled={busy}
              >
                Skip intro <ArrowUpRight size={14} />
              </button>
            </>
          )}
        </header>
        <main id="main">
          <section
            id="scene-hero"
            className="hero section-shell"
            aria-labelledby="hero-title"
          >
            <div className="hero-copy">
              <div className="availability">
                <span /> Available for opportunities
              </div>
              <p className="eyebrow hero-intro">Hello, I’m Sundareswaran B</p>
              <h1 id="hero-title">
                Small screens.
                <br />
                Big{" "}
                <span className="accent-word">
                  possibilities<span className="title-dot">.</span>
                </span>
              </h1>
              <p className="hero-description">
                I turn ideas into thoughtful mobile experiences.
                <br className="desktop-break" /> Flutter developer. Detail
                enthusiast. Builder at heart.
              </p>
              {revealed ? (
                <div className="hero-actions">
                  <a href="#scene-payanam" className="button button-primary">
                    Explore my work <ArrowUpRight size={18} />
                  </a>
                  <a href="#scene-about" className="text-link">
                    A little about me <ArrowDown size={16} />
                  </a>
                </div>
              ) : (
                <div className="entrance-action">
                  <MjolnirButton onStrike={strikeGlass} disabled={busy} />
                  <span className="entrance-instruction">
                    ONE STRIKE. EVERYTHING OPENS.
                  </span>
                </div>
              )}
              <div className="hero-tools">
                <span>BUILT WITH PURPOSE</span>
                <span>
                  <Code2 size={15} /> Flutter
                </span>
                <span>Dart</span>
                <span>Firebase</span>
              </div>
            </div>
            <HeroArtwork />
            {!revealed && (
              <div className="hero-glass" aria-hidden="true">
                <span className="glass-corner corner-tl" />
                <span className="glass-corner corner-tr" />
                <span className="glass-corner corner-bl" />
                <span className="glass-corner corner-br" />
                <div className="glass-reflection" />
                <span className="glass-surface-label">
                  SURFACE / 001 — BREAK TO EXPLORE
                </span>
              </div>
            )}
            <div className="hero-footer">
              {revealed ? (
                <a href="#scene-about">
                  <span className="scroll-cue">
                    <ArrowDown size={14} />
                  </span>{" "}
                  SCROLL TO EXPLORE
                </a>
              ) : (
                <span className="entrance-footer-note">
                  <span className="status-light" /> YOUR NEXT CHAPTER IS ON THE
                  OTHER SIDE.
                </span>
              )}
              <span>
                BASED IN TAMIL NADU, INDIA <span className="tiny-star">✳</span>
              </span>
              <span className="edition">PORTFOLIO / 2026</span>
            </div>
          </section>
          <div id="portfolio-content" hidden={!revealed && !busy}>
            <div className="chapter-heading section-shell">
              <span className="eyebrow">
                A LITTLE CONTEXT. A LOT OF CURIOSITY.
              </span>
              <span className="chapter-heading-note">
                The person behind the pixels <ArrowDown size={15} />
              </span>
            </div>
            <div className="journey section-shell">
              <div className="journey-thread" aria-hidden="true">
                <span />
              </div>
              <Chapter
                id="about"
                number="01"
                visual={<WorkflowArtwork variant="about" />}
              >
                <p className="eyebrow">01 / THE DEVELOPER</p>
                <h2 id="title-about">
                  Built with care.
                  <br />
                  <span className="muted-heading">Made for people.</span>
                </h2>
                <p>{PORTFOLIO.about}</p>
                <div className="detail-pills">
                  <span>
                    <Smartphone size={14} /> Android & iOS
                  </span>
                  <span>
                    <Code2 size={14} /> One thoughtful codebase
                  </span>
                </div>
                <p className="small-note">
                  From the first interaction to the smallest detail.
                </p>
              </Chapter>
              <Chapter
                id="experience"
                number="02"
                visual={<WorkflowArtwork variant="experience" />}
              >
                <p className="eyebrow">02 / THE JOURNEY SO FAR</p>
                <h2 id="title-experience">
                  Learning by
                  <br />
                  <span className="muted-heading">building real things.</span>
                </h2>
                <div className="role-heading">
                  <h3>{PORTFOLIO.experience.role}</h3>
                  <span>{PORTFOLIO.experience.duration}</span>
                </div>
                <p className="company-name">{PORTFOLIO.experience.company}</p>
                <ul className="experience-list">
                  {PORTFOLIO.experience.points.map((point) => (
                    <li key={point}>
                      <Check size={15} />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="experience-stats">
                  {PORTFOLIO.experience.counters.map((counter) => (
                    <div key={counter.label}>
                      <strong>{counter.value}</strong>
                      <span>{counter.label}</span>
                    </div>
                  ))}
                </div>
              </Chapter>
              <Chapter
                id="skills"
                number="03"
                visual={<StackArtwork activeSkill={hoveredSkill} />}
              >
                <p className="eyebrow">03 / MY EVERYDAY TOOLKIT</p>
                <h2 id="title-skills">
                  The right tools.
                  <br />
                  <span className="muted-heading">The right foundation.</span>
                </h2>
                <p>
                  A connected stack for responsive interfaces, reliable data,
                  and apps that feel effortless.
                </p>
                <div className="skill-list">
                  {PORTFOLIO.skills.map((skill) => (
                    <button
                      type="button"
                      key={skill}
                      onMouseEnter={() => setHoveredSkill(skill)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      onFocus={() => setHoveredSkill(skill)}
                      onBlur={() => setHoveredSkill(null)}
                      onClick={() => setHoveredSkill(skill)}
                      aria-pressed={hoveredSkill === skill}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
                <p className="small-note">
                  Explore a tool to see where it fits.
                </p>
              </Chapter>
              <div className="work-heading" aria-labelledby="selected-work-title">
                <div className="work-heading-copy">
                  <p className="eyebrow">04 / SELECTED WORK</p>
                  <h2 id="selected-work-title">
                    Purpose in <span>every project.</span>
                  </h2>
                  <p className="work-heading-description">
                    Mobile experiences for everyday journeys, better conversations,
                    and connected care.
                  </p>
                </div>
                <div className="work-project-count">
                  <strong>{String(PORTFOLIO.projects.length).padStart(2, "0")}</strong>
                  <span>Selected projects</span>
                </div>
                <nav className="work-project-links" aria-label="Explore selected projects">
                  {PORTFOLIO.projects.map((project, index) => (
                    <a key={project.id} href={`#scene-${project.id}`} aria-label={`View ${project.name} project`}>
                      <span className="work-link-number">0{index + 1}</span>
                      <span>{project.id === "emr" ? "EMR" : project.name}</span>
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </a>
                  ))}
                </nav>
              </div>
              {PORTFOLIO.projects.map((project, index) => (
                <Chapter
                  key={project.id}
                  id={project.id}
                  number={`0${index + 4}`}
                  className={`project-chapter project-${project.id}`}
                  style={
                    {
                      "--project-accent": projectDetails[index].color,
                    } as CSSProperties
                  }
                  visual={<ProjectArtwork project={project.id} />}
                >
                  <p className="eyebrow project-category">
                    <span>0{index + 1}</span> {projectDetails[index].category}
                  </p>
                  <h2 id={`title-${project.id}`} className="project-title">
                    {project.name}
                    <span className="project-title-arrow" aria-hidden="true">
                      <ArrowUpRight />
                    </span>
                  </h2>
                  <h3 className="project-tagline">{project.tagline}</h3>
                  <p>{project.description}</p>
                  <div className="project-stack">
                    {project.stack.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                  <div className="project-footnote">
                    <span />
                    <span>{projectDetails[index].feature}</span>
                  </div>
                </Chapter>
              ))}
              <Chapter
                id="education"
                number="08"
                className="education-chapter"
                visual={
                  <div className="education-art">
                    <div className="education-orbits" aria-hidden="true" />
                    <div className="education-card">
                      <GraduationCap size={38} strokeWidth={1.2} />
                      <span>THE FOUNDATION</span>
                      <strong>
                        Always a<br />
                        student.
                      </strong>
                      <div>
                        AI & DATA SCIENCE <span>’26</span>
                      </div>
                    </div>
                  </div>
                }
              >
                <p className="eyebrow">05 / STILL EXPLORING</p>
                <h2 id="title-education">
                  Curiosity doesn’t
                  <br />
                  <span className="muted-heading">
                    come with a finish line.
                  </span>
                </h2>
                <h3 className="degree">{PORTFOLIO.education.degree}</h3>
                <p>{PORTFOLIO.education.institution}</p>
                <span className="year-tag">
                  CLASS OF {PORTFOLIO.education.year}
                </span>
              </Chapter>
            </div>
            <section
              id="scene-contact"
              className="contact-section section-shell"
              aria-labelledby="contact-title"
            >
              <div className="contact-star" aria-hidden="true">
                ✳
              </div>
              <p className="eyebrow">HAVE SOMETHING IN MIND?</p>
              <h2 id="contact-title">
                Let’s build
                <br />
                <span>something great.</span>
              </h2>
              <p>
                Open to Flutter & mobile engineering opportunities.
                <br />
                Good ideas start with a conversation.
              </p>
              <a
                className="button button-primary"
                href={`${PORTFOLIO.contact.whatsapp}?text=${encodeURIComponent("Hi Sundareswaran!")}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Say hi on WhatsApp"
              >
                Say hi <ArrowUpRight size={18} />
              </a>
              <a
                className="contact-email"
                href={`mailto:${PORTFOLIO.contact.email}`}
              >
                <Mail size={16} />
                {PORTFOLIO.contact.email}
              </a>
              <div className="contact-socials">
                <a
                  href={PORTFOLIO.contact.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={17} /> GitHub <ArrowUpRight size={14} />
                </a>
                <a
                  href={PORTFOLIO.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin size={17} /> LinkedIn <ArrowUpRight size={14} />
                </a>
              </div>
            </section>
          </div>
        </main>
        <footer className="site-footer section-shell" hidden={!revealed}>
          <span>© {new Date().getFullYear()} Sundareswaran B</span>
          <span>
            <MapPin size={13} /> {PORTFOLIO.contact.location}
          </span>
          <a href="#scene-hero">
            Back to top <ArrowUpRight size={14} />
          </a>
          <button
            className="replay-entrance"
            type="button"
            onClick={replayEntrance}
          >
            Replay entrance ↗
          </button>
        </footer>
        <div
          className="chapter-indicator"
          aria-hidden="true"
          hidden={!revealed}
        >
          <span>
            {String(chapters.indexOf(activeSection) + 1).padStart(2, "0")}
          </span>
          <div />
          <span>{String(chapters.length).padStart(2, "0")}</span>
        </div>
      </div>
      <p className="sr-only gate-announcer" role="status" aria-live="polite">
        {busy
          ? "Mjölnir is breaking the glass. Opening the portfolio. Press Escape to skip the animation."
          : unlocked
            ? "Portfolio unlocked. Explore About, experience, skills, and projects."
            : "Welcome. Unleash Mjölnir to break the glass and reveal the portfolio, or select Skip intro."}
      </p>
      {busy && (
        <GlassShatter
          sourceRef={rootRef}
          onReveal={revealEntrance}
          onComplete={completeEntrance}
        />
      )}
    </>
  );
}

export default App;
