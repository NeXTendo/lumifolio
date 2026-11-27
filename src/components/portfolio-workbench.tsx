"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowTopRightOnSquareIcon,
  CheckIcon,
  ClipboardDocumentIcon,
  EnvelopeIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
} from "@heroicons/react/24/outline";
import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/lib/site";

type ProjectStatus = "Concept" | "In development" | "Working prototype";

interface Project {
  name: string;
  category: string;
  status: ProjectStatus;
  description: string;
  note: string;
  scope: readonly string[];
  stack: readonly string[];
  link?: string;
}

const projects: readonly Project[] = [
  {
    name: "WorkNest",
    category: "Workforce management",
    status: "Concept",
    description:
      "A workforce management SaaS concept for helping organisations manage employees and everyday workplace operations.",
    note: "Concept and architecture exploration. The features below describe the proposed direction, not a finished product.",
    scope: ["Employee management", "Roles & access", "Attendance tracking", "QR attendance", "HR dashboards", "Company data separation"],
    stack: ["Next.js", "Supabase", "PostgreSQL", "Tailwind CSS"],
  },
  {
    name: "Bedrock",
    category: "Community infrastructure",
    status: "In development",
    description:
      "A platform in development for residents to report infrastructure problems and follow what happens next.",
    note: "An ongoing product. The core idea is clearer reporting and better visibility of community issues.",
    scope: ["Roads", "Water supply", "Drainage", "Waste management", "Street lighting"],
    stack: ["Product design", "Web platform"],
  },
  {
    name: "MotorsportHub",
    category: "Automotive & motorsport",
    status: "In development",
    description:
      "An automotive content brand and an evolving vision for a wider enthusiast, marketplace and services ecosystem.",
    note: "The existing content brand is distinct from the larger digital platform vision, which is still in development.",
    scope: ["Vehicle marketplace", "Parts & accessories", "Workshops & services", "Performance & tuning", "Automotive media", "Community"],
    stack: ["Product direction", "Automotive media"],
  },
  {
    name: "MoneyMate",
    category: "Personal finance / Mobile",
    status: "Concept",
    description:
      "A personal finance and inventory management app concept, explored as a native Android experience.",
    note: "An exploration, not a released application. Potential functionality is still being shaped.",
    scope: ["Expense management", "Financial tracking", "Inventory organisation"],
    stack: ["Kotlin", "Jetpack Compose", "Room", "Hilt", "Supabase"],
  },
  {
    name: "BK & Co.",
    category: "Legal practice / Web",
    status: "Working prototype",
    description:
      "A website prototype for a legal practice, alongside separate domain, DNS and custom email setup.",
    note: "Working prototype; not presented as a fully launched site. The current website does not require a database.",
    scope: ["Website design", "Web development", "Domain & DNS", "Custom email configuration"],
    stack: ["Web design", "Development", "DNS"],
    link: "https://bkandco-tan.vercel.app",
  },
];

const navItems = ["Work", "Info", "Support"] as const;
type View = (typeof navItems)[number] | "Case";
const filterOptions = ["All", "Concept", "In development", "Working prototype"] as const;
type FilterOption = (typeof filterOptions)[number];

const amounts = [10, 25, 50, 100, 250, 500] as const;
const multipliers = [1, 2, 3, 5, 10] as const;

const skillGroups = [
  {
    label: "Frontend",
    items: ["JavaScript", "TypeScript", "React", "Next.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    label: "Backend & data",
    items: ["Supabase", "PostgreSQL", "Node.js", "REST APIs", "Database design", "Authentication", "Row Level Security"],
  },
  {
    label: "Mobile",
    items: ["Flutter", "React Native", "Kotlin", "Jetpack Compose", "Java"],
  },
  {
    label: "Tools & delivery",
    items: ["Git", "GitHub", "Vercel", "Visual Studio Code", "Resend", "Zoho", "DNS & custom domains"],
  },
] as const;

const creativeWork = [
  { title: "TechOhns", type: "Personal brand & identity", detail: "Geometric mark / cyan and blue-grey identity" },
  { title: "OTICKET", type: "Ticketing brand concept", detail: "Logo / ticket-inspired graphics / product mockups" },
  { title: "MotorsportHub", type: "Automotive content", detail: "Vehicle-led promotions / motorsport community" },
] as const;

function ProjectPlate({ index, project }: { index: number; project: Project }) {
  return (
    <div className={`plate plate-${index}`} aria-hidden="true">
      <div className="plate-top">
        <span>0{index + 1}</span>
        <span>{project.category}</span>
      </div>
      <div className="plate-center">
        {index === 0 && <p className="plate-statement">People, work &amp; the space between.</p>}
        {index === 1 && <p className="plate-statement">Make local issues easier to follow.</p>}
        {index === 2 && <span className="plate-monogram">MH</span>}
        {index === 3 && <p className="plate-statement">Money, with a plan.</p>}
        {index === 4 && <span className="plate-serif">BK &amp; Co.</span>}
      </div>
      <div className="plate-bottom">
        <span>{project.stack.slice(0, 3).join(" · ")}</span>
      </div>
    </div>
  );
}

export function PortfolioWorkbench() {
  const [view, setView] = useState<View>("Work");
  const [filter, setFilter] = useState<FilterOption>("All");
  const [selectedProject, setSelectedProject] = useState(0);
  const [showLivePreview, setShowLivePreview] = useState(false);
  const [selectedSkills, setSelectedSkills] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [amountInput, setAmountInput] = useState("50");
  const [multiplier, setMultiplier] = useState<(typeof multipliers)[number]>(1);
  const [paymentMethod, setPaymentMethod] = useState<"mobile" | "bank">("mobile");
  const [showReview, setShowReview] = useState(false);
  const [amountError, setAmountError] = useState("");
  const [previewRecognition, setPreviewRecognition] = useState(false);
  const [publicName, setPublicName] = useState("");
  const [publicMessage, setPublicMessage] = useState("");
  const [publicConsent, setPublicConsent] = useState(false);

  const audioContext = useRef<AudioContext | null>(null);
  const project = projects[selectedProject];
  const amount = Number(amountInput) || 0;
  const total = amount * multiplier;

  const visibleProjects = projects
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => filter === "All" || item.status === filter);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (audioContext.current) void audioContext.current.close();
    };
  }, []);

  function playTick() {
    if (!soundOn || typeof window === "undefined" || !window.AudioContext) return;
    const context = audioContext.current ?? (audioContext.current = new AudioContext());
    if (context.state !== "running") return;

    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = 640;
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.015, context.currentTime + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.05);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.055);
  }

  function changeView(next: View) {
    setView(next);
    setShowLivePreview(false);
    playTick();
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function openProject(index: number) {
    setSelectedProject(index);
    setShowLivePreview(false);
    setView("Case");
    playTick();
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopiedEmail(true);
      playTick();
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.assign(`mailto:${site.email}`);
    }
  }

  function updateAmountInput(value: string) {
    setAmountInput(value.replace(/\D/g, "").slice(0, 6));
    setShowReview(false);
    setAmountError("");
  }

  function pressKey(key: string) {
    if (key === "clear") {
      updateAmountInput("");
      return;
    }
    if (key === "delete") {
      updateAmountInput(amountInput.slice(0, -1));
      return;
    }
    if (amountInput.length < 6) updateAmountInput(`${amountInput}${key}`.replace(/^0+(?=\d)/, ""));
    playTick();
  }

  function reviewContribution() {
    if (!Number.isSafeInteger(amount) || amount < 10 || amount > 100000) {
      setAmountError("Enter a whole amount from K10 to K100,000.");
      setShowReview(false);
      return;
    }
    setAmountError("");
    setShowReview(true);
    playTick();
  }

  return (
    <div className="site-shell">
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="header-inner">
          <a
            className="wordmark"
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              changeView("Work");
            }}
          >
            <strong>{site.name}</strong>
            <span>{site.title} · {site.location}</span>
          </a>

          <nav className="site-nav" aria-label="Portfolio sections">
            {navItems.map((item) => {
              const active = view === item || (item === "Work" && view === "Case");
              return (
                <button
                  type="button"
                  key={item}
                  className={active ? "is-active" : ""}
                  aria-current={active ? "page" : undefined}
                  onClick={() => changeView(item)}
                >
                  {item}
                </button>
              );
            })}
          </nav>

          <div className="header-controls">
            <button
              type="button"
              className={`header-action${soundOn ? " is-on" : ""}`}
              onClick={() => {
                setSoundOn((enabled) => !enabled);
                if (!soundOn && typeof window !== "undefined" && window.AudioContext) {
                  const context = audioContext.current ?? (audioContext.current = new AudioContext());
                  if (context.state === "suspended") void context.resume();
                }
              }}
              aria-pressed={soundOn}
              aria-label={`Interface sounds ${soundOn ? "on" : "off"}`}
            >
              {soundOn ? <SpeakerWaveIcon /> : <SpeakerXMarkIcon />}
              <span>{soundOn ? "Sound" : "Muted"}</span>
            </button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="page-container">
        {view === "Work" && (
          <>
            <section id="home" className="intro-section">
              <p className="intro-kicker">Pumulo Mubiana — {site.title}</p>
              <h1 className="intro-title">
                I build products, interfaces, and practical software from sketch to launch.
              </h1>
              <p className="intro-lead">{site.intro}</p>
              <div className="intro-actions">
                <a className="action-primary" href={`mailto:${site.email}`}>
                  <EnvelopeIcon />
                  Get in touch
                </a>
                <button type="button" className="action-secondary" onClick={copyEmail}>
                  {copiedEmail ? <CheckIcon /> : <ClipboardDocumentIcon />}
                  {copiedEmail ? "Copied email" : site.email}
                </button>
              </div>
            </section>

            <section className="work-section" aria-live="polite">
              <div className="section-bar">
                <div>
                  <h2>Selected work</h2>
                  <p>Concepts, active builds, and a working prototype — each labelled honestly.</p>
                </div>
                <div className="filter-bar" role="tablist" aria-label="Filter projects by stage">
                  {filterOptions.map((option) => (
                    <button
                      type="button"
                      key={option}
                      role="tab"
                      aria-selected={filter === option}
                      className={filter === option ? "is-active" : ""}
                      onClick={() => {
                        setFilter(option);
                        playTick();
                      }}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="project-grid">
                {visibleProjects.map(({ item, index }) => (
                  <article className="project-item" key={item.name}>
                    <button
                      type="button"
                      className="plate-button"
                      onClick={() => openProject(index)}
                      aria-label={`Open ${item.name} project notes`}
                    >
                      <ProjectPlate index={index} project={item} />
                    </button>

                    <div className="project-meta">
                      <div className="project-heading">
                        <h3>{item.name}</h3>
                        <span className="project-stage">{item.status}</span>
                      </div>
                      <p className="project-summary">{item.description}</p>
                      <div className="project-links">
                        <button type="button" className="link-btn" onClick={() => openProject(index)}>
                          Project notes <ArrowRightIcon />
                        </button>
                        {item.link && (
                          <a className="link-muted" href={item.link} target="_blank" rel="noreferrer">
                            Live prototype <ArrowTopRightOnSquareIcon />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}

        {view === "Case" && (
          <article className="case-section" key={`case-${project.name}`}>
            <div className="case-top">
              <button type="button" className="link-btn" onClick={() => changeView("Work")}>
                <ArrowLeftIcon /> All projects
              </button>
              <span className="project-stage">{project.status}</span>
            </div>

            <header className="case-header">
              <span className="eyebrow-text">
                {String(selectedProject + 1).padStart(2, "0")} / {project.category}
              </span>
              <h1>{project.name}</h1>
              <p>{project.description}</p>
            </header>

            <div className="case-details">
              <div className="detail-block">
                <span className="eyebrow-text">Current stage</span>
                <p>{project.note}</p>
              </div>
              <div className="detail-block">
                <span className="eyebrow-text">Areas in scope</span>
                <ul>
                  {project.scope.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="detail-block">
                <span className="eyebrow-text">Technology &amp; tools</span>
                <ul>
                  {project.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            {project.link ? (
              <div className="preview-area">
                <div className="preview-controls">
                  <button
                    type="button"
                    className="action-primary"
                    onClick={() => {
                      setShowLivePreview((show) => !show);
                      playTick();
                    }}
                  >
                    {showLivePreview ? "Hide live preview" : "Load live prototype"}
                    <ArrowRightIcon />
                  </button>
                  <a className="action-secondary" href={project.link} target="_blank" rel="noreferrer">
                    Open in new tab <ArrowTopRightOnSquareIcon />
                  </a>
                </div>

                {showLivePreview && (
                  <div className="embed-frame">
                    <iframe
                      src={project.link}
                      title={`${project.name} live website prototype`}
                      loading="lazy"
                      sandbox="allow-scripts allow-forms allow-popups"
                    />
                  </div>
                )}
              </div>
            ) : (
              <p className="empty-preview">No public preview URL has been supplied for this project yet.</p>
            )}

            <nav className="case-nav" aria-label="Browse projects">
              <button
                type="button"
                className="link-btn"
                onClick={() => openProject((selectedProject - 1 + projects.length) % projects.length)}
              >
                <ArrowLeftIcon />
                {projects[(selectedProject - 1 + projects.length) % projects.length].name}
              </button>
              <button
                type="button"
                className="link-btn"
                onClick={() => openProject((selectedProject + 1) % projects.length)}
              >
                {projects[(selectedProject + 1) % projects.length].name}
                <ArrowRightIcon />
              </button>
            </nav>
          </article>
        )}

        {view === "Info" && (
          <div className="info-section" key="info">
            <header className="info-header">
              <span className="eyebrow-text">About</span>
              <h1>From the first sketch to something useful.</h1>
            </header>

            <div className="info-columns">
              <div className="info-bio">
                <p>
                  I like the whole process: understanding a problem, choosing a sensible approach and shaping the details until the result is useful and easy to use.
                </p>
                <p>
                  I build web and mobile products, connect backend services and handle practical delivery details like domains, DNS and custom email.
                </p>
                <div className="info-actions">
                  <a className="link-btn" href={site.github} target="_blank" rel="noreferrer">
                    GitHub <ArrowTopRightOnSquareIcon />
                  </a>
                  <a className="link-btn" href={site.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn <ArrowTopRightOnSquareIcon />
                  </a>
                  <button type="button" className="link-btn" onClick={copyEmail}>
                    {copiedEmail ? "Copied email" : site.email}
                  </button>
                </div>
              </div>

              <div className="info-toolkit">
                <span className="eyebrow-text">Technical toolkit</span>
                <div className="toolkit-tabs" role="tablist" aria-label="Technical skill categories">
                  {skillGroups.map((group, index) => (
                    <button
                      type="button"
                      role="tab"
                      aria-selected={selectedSkills === index}
                      className={selectedSkills === index ? "is-active" : ""}
                      key={group.label}
                      onClick={() => {
                        setSelectedSkills(index);
                        playTick();
                      }}
                    >
                      {group.label}
                    </button>
                  ))}
                </div>
                <ul className="toolkit-list" role="tabpanel">
                  {skillGroups[selectedSkills].items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="toolkit-note">A working toolkit, not a claim of expertise in everything listed.</p>
              </div>
            </div>

            <section className="archive-section">
              <span className="eyebrow-text">Creative archive</span>
              <div className="archive-rows">
                {creativeWork.map((item, index) => (
                  <div className="archive-row" key={item.title}>
                    <span className="archive-num">0{index + 1}</span>
                    <div>
                      <strong>{item.title}</strong>
                      <span>{item.type}</span>
                    </div>
                    <p>{item.detail}</p>
                  </div>
                ))}
              </div>

              <div className="practice-grid">
                <div>
                  <span className="eyebrow-text">Practice</span>
                  <p>Photography · Videography · Graphic design · Creative direction · Social media</p>
                </div>
                <div>
                  <span className="eyebrow-text">Tools</span>
                  <p>Photoshop · Affinity · Premiere Pro · Blender · CapCut</p>
                </div>
                <div>
                  <span className="eyebrow-text">Interests</span>
                  <p>Automotive engineering · Engine builds · Tuning · Motorsport · Drag racing</p>
                </div>
              </div>
            </section>
          </div>
        )}

        {view === "Support" && (
          <div className="support-section" key="support">
            <div className="notice-callout" role="status">
              <strong>Payments aren&apos;t live yet</strong>
              <p>
                Still waiting on payment gateway access for Mobile Money and card checkout. You can test the calculator below, but no real payments are processed or charged.
              </p>
            </div>

            <div className="support-columns">
              <section className="calc-panel">
                <div className="calc-header">
                  <span>Contribution (ZMW)</span>
                  <span>Gateway pending</span>
                </div>

                <label className="calc-screen" htmlFor="support-amount">
                  <span className="calc-currency">K</span>
                  <input
                    id="support-amount"
                    type="number"
                    min="10"
                    max="100000"
                    step="1"
                    value={amountInput}
                    onChange={(event) => updateAmountInput(event.target.value)}
                    aria-label="Contribution amount in Zambian kwacha"
                  />
                  <span className="calc-total">
                    K{total.toLocaleString()} <small>×{multiplier}</small>
                  </span>
                </label>

                <div className="calc-presets" aria-label="Suggested amounts">
                  {amounts.map((value) => (
                    <button
                      type="button"
                      key={value}
                      className={amount === value ? "is-active" : ""}
                      aria-pressed={amount === value}
                      onClick={() => updateAmountInput(String(value))}
                    >
                      K{value}
                    </button>
                  ))}
                </div>

                <div className="calc-controls">
                  <div>
                    <span className="eyebrow-text">Multiplier</span>
                    <div className="calc-multipliers">
                      {multipliers.map((value) => (
                        <button
                          type="button"
                          key={value}
                          aria-pressed={multiplier === value}
                          className={multiplier === value ? "is-active" : ""}
                          onClick={() => {
                            setMultiplier(value);
                            setShowReview(false);
                            playTick();
                          }}
                        >
                          ×{value}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="calc-keypad" aria-label="Amount keypad">
                    {["1", "2", "3", "4", "5", "6", "7", "8", "9", "clear", "0", "delete"].map((key) => (
                      <button
                        type="button"
                        key={key}
                        aria-label={key === "clear" ? "Clear amount" : key === "delete" ? "Delete last digit" : `Add digit ${key}`}
                        onClick={() => pressKey(key)}
                      >
                        {key === "clear" ? "C" : key === "delete" ? "⌫" : key}
                      </button>
                    ))}
                  </div>
                </div>

                {amountError && <p className="calc-error" role="alert">{amountError}</p>}
              </section>

              <section className="support-panel">
                {!showReview ? (
                  <>
                    <span className="eyebrow-text">Support the work</span>
                    <h2>Keep good ideas moving.</h2>
                    <p>
                      If you enjoy what I build, create or share, a contribution helps me keep developing projects and exploring new ideas.
                    </p>

                    <span className="eyebrow-text method-title">Planned payment route</span>
                    <div className="method-options">
                      <button
                        type="button"
                        className={paymentMethod === "mobile" ? "is-active" : ""}
                        aria-pressed={paymentMethod === "mobile"}
                        onClick={() => {
                          setPaymentMethod("mobile");
                          setShowReview(false);
                          playTick();
                        }}
                      >
                        <strong>Mobile Money</strong>
                        <span>MTN · Airtel · Zamtel*</span>
                      </button>
                      <button
                        type="button"
                        className={paymentMethod === "bank" ? "is-active" : ""}
                        aria-pressed={paymentMethod === "bank"}
                        onClick={() => {
                          setPaymentMethod("bank");
                          setShowReview(false);
                          playTick();
                        }}
                      >
                        <strong>Bank / Card</strong>
                        <span>Via supported provider*</span>
                      </button>
                    </div>

                    <p className="support-footnote">
                      * Provider access and merchant setup are still pending. No payment is taken here.
                    </p>

                    <button type="button" className="action-primary" onClick={reviewContribution}>
                      Preview K{total.toLocaleString()} summary <ArrowRightIcon />
                    </button>
                  </>
                ) : (
                  <div className="review-panel" role="status">
                    <span className="eyebrow-text">Preview summary</span>
                    <h2>K{total.toLocaleString()}</h2>
                    <p>{paymentMethod === "mobile" ? "Mobile Money" : "Bank / card"} · ×{multiplier}</p>
                    <p className="review-notice">Checkout not connected — no charge made and nothing sent.</p>
                    <div className="review-actions">
                      <button type="button" className="action-secondary" onClick={() => setShowReview(false)}>
                        <ArrowLeftIcon /> Edit amount
                      </button>
                      <a className="action-primary" href={`mailto:${site.email}?subject=Supporting%20your%20work`}>
                        <EnvelopeIcon /> Ask about supporting
                      </a>
                    </div>
                  </div>
                )}
              </section>
            </div>

            <aside className="recognition-section">
              <div>
                <span className="eyebrow-text">Wall of appreciation</span>
                <p>
                  No public notes yet. Supporters will only appear here after checkout is connected and with explicit permission.
                </p>
              </div>
              <div>
                <label className="check-label">
                  <input
                    type="checkbox"
                    checked={previewRecognition}
                    onChange={(event) => setPreviewRecognition(event.target.checked)}
                  />
                  <span>Preview public recognition</span>
                </label>

                {previewRecognition && (
                  <div className="recognition-inputs">
                    <label>
                      Public display name
                      <input
                        value={publicName}
                        onChange={(event) => setPublicName(event.target.value)}
                        maxLength={60}
                        placeholder="Name to show"
                      />
                    </label>
                    <label>
                      Public note (optional)
                      <textarea
                        value={publicMessage}
                        onChange={(event) => setPublicMessage(event.target.value)}
                        maxLength={180}
                        rows={2}
                        placeholder="A short message"
                      />
                    </label>
                    <label className="check-label full">
                      <input
                        type="checkbox"
                        checked={publicConsent}
                        onChange={(event) => setPublicConsent(event.target.checked)}
                      />
                      <span>I consent to showing this name and note publicly.</span>
                    </label>
                    <div className="recognition-result" aria-live="polite">
                      <span className="eyebrow-text">Local preview · not published</span>
                      {publicConsent && publicName.trim() ? (
                        <div>
                          <strong>{publicName.trim()}</strong>
                          <p>{publicMessage.trim() || "Supporting the work."}</p>
                        </div>
                      ) : (
                        <p>Enter a public name and check consent to preview recognition.</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </aside>

            <p className="pin-disclaimer">
              Your mobile-money PIN is never entered on this site. When live checkout is connected, approval happens through your operator&apos;s secure prompt.
            </p>
          </div>
        )}
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <span>{site.name}</span>
          <div className="footer-links">
            <a href={site.github} target="_blank" rel="noreferrer">
              GitHub <ArrowTopRightOnSquareIcon />
            </a>
            <a href={site.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowTopRightOnSquareIcon />
            </a>
            <a href={`mailto:${site.email}`}>Email</a>
          </div>
          <span>© 2026</span>
        </div>
      </footer>
    </div>
  );
}
