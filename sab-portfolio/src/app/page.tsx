"use client";

import React, { useEffect, useState } from "react";

type ProjectCategory = "all" | "fullstack" | "stem";

interface SkillGroup {
  category: string;
  items: string[];
}

interface FocusCard {
  label: string;
  title: string;
  description: string;
}

interface JourneyMilestone {
  period: string;
  role: string;
  organization: string;
  summary: string;
  bullets: string[];
  extraBullets: string[];
}

interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, "all">;
  badge: string;
  meta: string;
  title: string;
  description: string;
  stack: string[];
}

interface SketchItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  medium: string;
}

const LINKEDIN_URL = "https://www.linkedin.com/in/sabona-tolasa/";
const TELEGRAM_URL = "https://t.me/sabonart";
const FREECODECAMP_CERT_URL =
  "https://freecodecamp.org/certification/SabonaTolasa/responsive-web-design";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_KEY = "e80df2f0-7755-424a-a9be-0cf55182e54c";
const RECEIVER_EMAIL = "sabonatolasa@gmail.com";

const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend & UI",
    items: [
      "React & Next.js",
      "TypeScript & JavaScript",
      "HTML5 & Tailwind CSS",
      "Responsive Interfaces",
      "Accessible Components",
    ],
  },
  {
    category: "Backend & APIs",
    items: [
      "RESTful APIs",
      "Node.js & Express",
      "Python Scripting",
      "Auth & Role Workflows",
      "Service Integration",
    ],
  },
  {
    category: "Databases & Cloud",
    items: [
      "PostgreSQL & SQL",
      "SQL Server",
      "Version Control & CI/CD",
      "Cloud Hosting",
      "Workflow Automation",
    ],
  },
  {
    category: "Quantitative & Craft",
    items: [
      "Mathematical Modeling",
      "Algorithmic Reasoning",
      "STEM & Code Evaluation",
      "LaTeX Documentation",
      "Realistic Charcoal & Pencil Sketches",
    ],
  },
];

const FOCUS_CARDS: FocusCard[] = [
  {
    label: "Engineering Approach",
    title: "Full-Stack Architecture",
    description:
      "Building responsive web interfaces paired with structured APIs, clean state management, and reliable database persistence.",
  },
  {
    label: "Workflow Efficiency",
    title: "Automation & Tooling",
    description:
      "Writing Python utilities, static checks, and repeatable scripts that eliminate manual bottlenecks and improve code quality.",
  },
  {
    label: "Analytical Rigor",
    title: "Quantitative & STEM Reasoning",
    description:
      "Applying mathematical and engineering problem-solving from Addis Ababa University, Turing, and MathMaster to complex tasks.",
  },
];

const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    period: "Full-Stack",
    role: "Full-Stack Software Developer",
    organization: "Web Applications, APIs & Databases",
    summary:
      "End-to-end development of responsive web applications, structured APIs, and relational database systems.",
    bullets: [
      "Designed and shipped full-stack web applications using React, Next.js, TypeScript, and Tailwind CSS with structured backend APIs.",
      "Modeled relational schemas and queries across PostgreSQL and SQL Server for reliable data persistence and reporting.",
    ],
    extraBullets: [
      "Built role-based workflows, form validation, and automated cloud deployments.",
      "Created Python scripts for data validation, testing, and workflow automation.",
    ],
  },
  {
    period: "Remote",
    role: "Technical & Scientific Evaluation Specialist",
    organization: "Turing • Remote",
    summary:
      "Authored and reviewed multi-step technical and scientific evaluation tasks and verification criteria.",
    bullets: [
      "Created and validated structured evaluation problems across software engineering, quantitative reasoning, genomics, metabolic engineering, and clinical translation.",
      "Built grading rubrics, programmatic checks, and LaTeX specifications focused on accuracy and reproducibility.",
    ],
    extraBullets: [
      "Reviewed technical responses for edge-case correctness, clarity, and execution reliability.",
    ],
  },
  {
    period: "Jul 2023 – Jun 2026",
    role: "Math Expert (Top Performer)",
    organization: "MathMaster • Remote",
    summary:
      "Multi-time Top Performer delivering clear, step-by-step mathematical solutions and formal proofs.",
    bullets: [
      "Recognized multiple times as a Top Performer solving problems across calculus, linear algebra, differential equations, discrete mathematics, and probability.",
      "Presented structured, easy-to-follow analytical walkthroughs with consistent accuracy.",
    ],
    extraBullets: [],
  },
  {
    period: "Class of 2024",
    role: "B.Sc. in Electrical & Computer Engineering",
    organization: "Addis Ababa University",
    summary:
      "Undergraduate engineering degree covering software engineering, algorithms, systems, and databases.",
    bullets: [
      "Graduated in 2024 with a B.Sc. in Electrical & Computer Engineering from Addis Ababa University.",
      "Verified in freeCodeCamp Responsive Web Design (Mar 4, 2023) and Cisco Networking Academy & OpenEDG Python Essentials 1 (Mar 7, 2023).",
    ],
    extraBullets: [],
  },
];

const PROJECTS: ProjectItem[] = [
  {
    id: "web-portal",
    category: "fullstack",
    badge: "Full-Stack Web App",
    meta: "Next.js • TypeScript",
    title: "Role-Based Tracking & Reporting Web Portal",
    description:
      "Responsive web portal featuring role-based views, interactive charts, structured workflows, and cloud data synchronization.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Cloud Sync"],
  },
  {
    id: "python-tooling",
    category: "fullstack",
    badge: "Automation & Tooling",
    meta: "Python • Automation",
    title: "Automated Code Audit & Workflow Scripts",
    description:
      "Python utilities for static checks, defect scanning, data parsing, and structured CSV/JSON reporting.",
    stack: ["Python", "Automation", "Static Checks", "Reporting"],
  },
  {
    id: "stem-evaluation",
    category: "stem",
    badge: "Technical & STEM Work",
    meta: "Turing • Evaluation",
    title: "Multi-Domain STEM & Code Evaluation Suite",
    description:
      "Structured evaluation tasks, rubrics, and verification checks spanning software engineering, quantitative analysis, and life sciences.",
    stack: ["Python", "LaTeX", "Rubric Design", "Verification"],
  },
  {
    id: "math-problem-solving",
    category: "stem",
    badge: "Applied Mathematics",
    meta: "MathMaster • Top Performer",
    title: "Step-by-Step Quantitative Solutions",
    description:
      "Clear mathematical solutions and derivations across calculus, linear algebra, probability, and differential equations.",
    stack: ["Calculus", "Linear Algebra", "Probability", "LaTeX"],
  },
];

const SKETCHES: SketchItem[] = [
  {
    id: "sketch-1",
    src: "art-1.jpg",
    alt: "Realistic Portrait Study I - Charcoal and Pencil Sketch",
    title: "Realistic Portrait Study I",
    medium: "Realistic Charcoal & Pencil Sketch on Paper",
  },
  {
    id: "sketch-2",
    src: "art-2.jpg",
    alt: "Realistic Tonal and Light Study II - Charcoal and Pencil Sketch",
    title: "Realistic Tonal & Light Study II",
    medium: "Realistic Charcoal & Pencil Sketch on Paper",
  },
  {
    id: "sketch-3",
    src: "art-3.jpg",
    alt: "Realistic Expression and Texture Study III - Charcoal and Pencil Sketch",
    title: "Realistic Expression & Texture Study III",
    medium: "Realistic Charcoal & Pencil Sketch on Paper",
  },
];

const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com",
  "tempmail.com",
  "10minutemail.com",
  "guerrillamail.com",
  "yopmail.com",
]);

function validateSenderEmail(email: string): { valid: boolean; reason?: string } {
  const normalized = email.trim().toLowerCase();
  const strictRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

  if (!strictRegex.test(normalized)) {
    return {
      valid: false,
      reason: "Please enter a valid sender email address (for example, name@company.com).",
    };
  }

  if (normalized === RECEIVER_EMAIL) {
    return {
      valid: false,
      reason: "Please enter your own email address so Sabona can reply directly to you.",
    };
  }

  const domain = normalized.split("@")[1];
  if (DISPOSABLE_DOMAINS.has(domain)) {
    return {
      valid: false,
      reason: "Disposable email addresses are not accepted. Please use a permanent email address.",
    };
  }

  return { valid: true };
}

async function checkSenderMailServer(senderEmail: string): Promise<boolean> {
  const domain = senderEmail.split("@")[1];
  try {
    const response = await fetch(
      `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domain)}&type=MX`,
      { headers: { Accept: "application/dns-json" } }
    );
    const data = await response.json();
    return Array.isArray(data.Answer) && data.Answer.length > 0;
  } catch {
    return true;
  }
}

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const [lightboxSketch, setLightboxSketch] = useState<SketchItem | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [messageText, setMessageText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxSketch(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleDownloadOnePageCV = () => {
    const previousTitle = document.title;
    document.title = "Sabona_Tolasa_CV";
    window.print();
    document.title = previousTitle;
  };

  const filteredProjects =
    activeCategory === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const handleContactSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatusMessage(null);

    const trimmedEmail = senderEmail.trim();
    const formatCheck = validateSenderEmail(trimmedEmail);
    if (!formatCheck.valid) {
      setStatusMessage({
        type: "error",
        text: formatCheck.reason || "Please enter a valid sender email address.",
      });
      return;
    }

    setSubmitting(true);
    const hasMx = await checkSenderMailServer(trimmedEmail);
    if (!hasMx) {
      setSubmitting(false);
      setStatusMessage({
        type: "error",
        text: "The sender email domain does not exist or cannot receive replies. Please check for typos.",
      });
      return;
    }

    try {
      const formData = new FormData();
      formData.append("access_key", WEB3FORMS_KEY);
      formData.append("subject", "New Portfolio Message for Sabona Tolasa");
      formData.append("name", senderName.trim());
      formData.append("email", trimmedEmail);
      formData.append("message", messageText.trim());

      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        body: formData,
      });
      const result = await response.json();

      if (result.success) {
        setStatusMessage({
          type: "success",
          text: `Message delivered! Sabona will reply to ${trimmedEmail} soon.`,
        });
        setSenderName("");
        setSenderEmail("");
        setMessageText("");
      } else {
        setStatusMessage({
          type: "error",
          text: `Delivery failed: ${result.message || "Please try again."}`,
        });
      }
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error. Please check your connection and try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#05070a] text-slate-200">
      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-40 bg-[#05070a]/90 backdrop-blur-md border-b border-slate-800/80 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <a href="#top" className="flex items-center gap-2.5 shrink-0 group">
            <span className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-400 font-mono text-xs font-semibold flex items-center justify-center tracking-wider transition-transform duration-200 group-hover:scale-110 group-hover:border-sky-400">
              ST
            </span>
            <span className="hover-name-badge font-semibold text-white tracking-tight text-sm sm:text-base">
              Sabona Tolasa
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-400">
            <a href="#about" className="hover-nav-link hover:text-sky-400">
              About
            </a>
            <a href="#skills" className="hover-nav-link hover:text-sky-400">
              Skills
            </a>
            <a href="#focus" className="hover-nav-link hover:text-sky-400">
              Focus
            </a>
            <a href="#journey" className="hover-nav-link hover:text-sky-400">
              Journey
            </a>
            <a href="#projects" className="hover-nav-link hover:text-sky-400">
              Projects
            </a>
            <a href="#artwork" className="hover-nav-link hover:text-sky-400">
              Sketches
            </a>
            <a href="#contact" className="hover-nav-link hover:text-sky-400">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadOnePageCV}
              className="hover-btn hidden sm:inline-flex px-3 py-1.5 text-xs font-medium rounded-md border border-slate-700 bg-[#0a0e17] text-slate-300 hover:border-sky-500/50 hover:text-sky-400"
            >
              Download 1-Page CV
            </button>
            <a
              href="#contact"
              className="hover-btn px-3.5 py-2 text-xs font-semibold rounded-md bg-sky-500 text-slate-950 hover:bg-sky-400"
            >
              Get in Touch
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
              className="hover-btn lg:hidden w-10 h-10 rounded-md border border-slate-700 bg-[#0a0e17] text-slate-300 hover:text-white flex items-center justify-center"
            >
              {mobileMenuOpen ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0a0e17] border-b border-slate-800 px-4 pt-3 pb-5 space-y-2">
            {[
              { href: "#about", label: "About" },
              { href: "#skills", label: "Skills" },
              { href: "#focus", label: "Focus" },
              { href: "#journey", label: "Journey" },
              { href: "#projects", label: "Projects" },
              { href: "#artwork", label: "Realistic Charcoal & Pencil Sketches" },
              { href: "#contact", label: "Contact" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-300 transition-all hover:translate-x-2 hover:bg-[#0f1623] hover:text-sky-400"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleDownloadOnePageCV();
                }}
                className="hover-btn w-full py-2.5 px-3 rounded-lg border border-slate-700 bg-[#0f1623] text-xs font-semibold text-sky-400 text-center"
              >
                Download 1-Page CV (PDF)
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="bg-[#0a0e17]/60 border-b border-slate-800/80 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-sky-900/20 via-transparent to-transparent pointer-events-none no-print" />
        <div className="print-hero-header print-container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-24 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-8">
              <div>
                <h1 className="hover-title text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight mb-2 sm:mb-3 cursor-default">
                  Sabona Tolasa
                </h1>
              </div>

              <p className="print-subtitle hover-subtitle text-base sm:text-xl font-medium text-sky-400 mb-4 sm:mb-5 cursor-default">
                Full-Stack Developer
              </p>

              <p className="print-summary hover-text-block text-sm sm:text-lg text-slate-400 leading-relaxed max-w-3xl mb-7 sm:mb-8 cursor-default">
                Full-stack software developer and B.Sc. Electrical &amp; Computer Engineering graduate (Addis Ababa University, Class of 2024), building clean web applications and APIs alongside remote work at Turing and MathMaster and realistic charcoal and pencil sketches.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 no-print">
                <a
                  href="#contact"
                  className="hover-btn px-5 py-3 sm:py-2.5 rounded-lg bg-sky-500 text-slate-950 text-sm font-semibold hover:bg-sky-400 text-center"
                >
                  Get in Touch
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-btn px-4 py-3 sm:py-2.5 rounded-lg border border-slate-700 bg-[#0f1623] text-slate-200 text-sm font-medium hover:border-sky-500/50 hover:text-sky-400 text-center"
                >
                  LinkedIn Profile
                </a>
                <button
                  type="button"
                  onClick={handleDownloadOnePageCV}
                  className="hover-btn px-4 py-3 sm:py-2.5 rounded-lg border border-slate-700 bg-[#0f1623] text-slate-200 text-sm font-medium hover:border-sky-500/50 hover:text-sky-400 text-center"
                >
                  Download 1-Page CV
                </button>
              </div>
            </div>

            {/* Snapshot Card (Excluded from 1-Page Print CV) */}
            <div className="lg:col-span-4 print-hide-snapshot">
              <div className="hover-card bg-[#0f1623] border border-slate-800 rounded-xl p-5 sm:p-6 space-y-3.5 sm:space-y-4 shadow-2xl">
                <div className="hover-heading text-xs font-mono uppercase tracking-wider text-sky-400 border-b border-slate-800 pb-2.5 cursor-default">
                  <span>Developer Snapshot</span>
                </div>
                <div className="transition-transform duration-200 hover:translate-x-2 cursor-default">
                  <div className="text-xs text-slate-500">Name</div>
                  <div className="hover-name-badge text-sm font-semibold text-white">Sabona Tolasa</div>
                </div>
                <div className="transition-transform duration-200 hover:translate-x-2 cursor-default">
                  <div className="text-xs text-slate-500">Role</div>
                  <div className="text-sm font-semibold text-slate-200">Full-Stack Developer</div>
                </div>
                <div className="transition-transform duration-200 hover:translate-x-2 cursor-default">
                  <div className="text-xs text-slate-500">Education</div>
                  <div className="text-sm font-semibold text-slate-200">B.Sc. Electrical &amp; Computer Eng. • AAU (2024)</div>
                </div>
                <div className="transition-transform duration-200 hover:translate-x-2 cursor-default">
                  <div className="text-xs text-slate-500">Remote Experience</div>
                  <div className="text-sm font-semibold text-slate-200">Turing &amp; MathMaster (Top Performer)</div>
                </div>
                <div className="transition-transform duration-200 hover:translate-x-2 cursor-default">
                  <div className="text-xs text-slate-500">Credentials</div>
                  <div className="text-sm font-semibold text-slate-200">freeCodeCamp &amp; Python Essentials 1</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="print-container print-hide-extra max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <div className="md:col-span-1">
            <h2 className="hover-heading text-xl font-bold text-white cursor-default">About Sabona</h2>
            <p className="hover-text-block text-sm text-slate-400 mt-1 cursor-default">
              Full-stack development, analytical clarity, and realistic sketching.
            </p>
          </div>
          <div className="md:col-span-2 space-y-4 text-slate-300 leading-relaxed text-sm sm:text-base">
            <p className="hover-text-block cursor-default">
              I am a <strong className="text-white">Full-Stack Developer</strong> with a <strong className="text-white">B.Sc. in Electrical &amp; Computer Engineering from Addis Ababa University (Class of 2024)</strong>. I enjoy turning product requirements into clear user interfaces, well-structured APIs, and dependable data layers.
            </p>
            <p className="hover-text-block cursor-default">
              My experience spans full-stack web engineering, remote work on <strong className="text-sky-400">Turing</strong> technical and scientific evaluations, and serving as a <strong className="text-sky-400">Top Performer Math Expert on MathMaster</strong> (Jul 2023 – Jun 2026). Outside of code, I create <strong className="text-white">realistic charcoal and pencil sketches</strong> and share pieces on Telegram.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="print-container bg-[#0a0e17]/60 border-y border-slate-800/80 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 sm:mb-10">
            <h2 className="hover-heading text-2xl font-bold text-white cursor-default">Technical Toolkit</h2>
            <p className="hover-text-block text-sm text-slate-400 mt-1 no-print cursor-default">
              Core full-stack technologies, databases, analytical tools, and creative craft.
            </p>
          </div>

          <div className="print-four-col grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className="print-card hover-card bg-[#0f1623] border border-slate-800 rounded-xl p-5"
              >
                <h3 className="hover-heading text-xs font-mono font-bold text-sky-400 uppercase tracking-wider mb-3 cursor-default">
                  {group.category}
                </h3>
                <ul className="space-y-2 text-sm text-slate-300">
                  {group.items.map((item) => (
                    <li key={item} className="hover-bullet cursor-default">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Focus Areas Section (Hidden on 1-Page Print CV) */}
      <section id="focus" className="print-container print-hide-extra max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="mb-8 sm:mb-10">
          <h2 className="hover-heading text-2xl font-bold text-white cursor-default">Focus Areas</h2>
          <p className="hover-text-block text-sm text-slate-400 mt-1 cursor-default">
            How I approach web engineering, automation, and structured problem solving.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FOCUS_CARDS.map((card) => (
            <div
              key={card.title}
              className="hover-card bg-[#0f1623] border border-slate-800 rounded-xl p-5 sm:p-6"
            >
              <div className="text-xs font-mono text-sky-400 mb-1">{card.label}</div>
              <h3 className="hover-heading text-base sm:text-lg font-bold text-white mb-2 cursor-default">
                {card.title}
              </h3>
              <p className="hover-text-block text-sm text-slate-400 leading-relaxed cursor-default">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Journey Section (Experience, Education & Credentials) */}
      <section id="journey" className="bg-[#0a0e17]/60 border-y border-slate-800/80 py-12 sm:py-16">
        <div className="print-container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 sm:mb-10">
            <h2 className="hover-heading text-2xl font-bold text-white cursor-default">
              Professional &amp; Academic Journey
            </h2>
            <p className="hover-text-block text-sm text-slate-400 mt-1 no-print cursor-default">
              Full-stack development, remote work at Turing and MathMaster, and academic credentials.
            </p>
          </div>

          <div className="print-reset-spacing space-y-5 sm:space-y-6">
            {JOURNEY_MILESTONES.map((item) => (
              <div
                key={item.role}
                className="print-card hover-card border border-slate-800 rounded-xl p-5 sm:p-8 bg-[#0f1623]/90"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div>
                    <h3 className="hover-heading text-base sm:text-lg font-bold text-white cursor-default">
                      {item.role}
                    </h3>
                    <p className="hover-text-block text-xs sm:text-sm font-medium text-sky-400 cursor-default">
                      {item.organization}
                    </p>
                  </div>
                  <span className="hover-chip font-mono text-xs px-3 py-1 rounded-md bg-[#05070a] border border-slate-800 text-sky-400 self-start cursor-default">
                    {item.period}
                  </span>
                </div>

                <p className="hover-text-block text-sm text-slate-300 mb-3 print-hide-extra cursor-default">
                  {item.summary}
                </p>

                <ul className="space-y-2 text-sm text-slate-300 list-disc pl-5">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="hover-bullet cursor-default">
                      {bullet}
                    </li>
                  ))}
                  {item.extraBullets.map((bullet) => (
                    <li key={bullet} className="hover-bullet print-hide-extra cursor-default">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="print-reset-spacing mt-8 pt-8 border-t border-slate-800/80">
            <h3 className="hover-heading text-xs font-mono uppercase tracking-wider text-sky-400 mb-4 no-print cursor-default">
              Verified Certifications
            </h3>
            <div className="print-two-col grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="print-card hover-card border border-slate-800 rounded-xl p-5 bg-[#0f1623]/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-mono text-slate-400 mb-1">
                    freeCodeCamp • Issued March 4, 2023
                  </div>
                  <h4 className="hover-heading text-sm font-bold text-white cursor-default">
                    Responsive Web Design Developer Certification
                  </h4>
                  <p className="hover-text-block text-xs text-slate-400 mt-1 print-hide-extra cursor-default">
                    300 hours of coursework in semantic HTML, CSS layouts, and responsive design.
                  </p>
                </div>
                <a
                  href={FREECODECAMP_CERT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-btn self-start sm:self-center shrink-0 px-3.5 py-2 rounded-lg border border-slate-700 bg-[#05070a] text-xs font-mono text-sky-400 hover:border-sky-500/50 no-print"
                >
                  Verify &rarr;
                </a>
              </div>

              <div className="print-card hover-card border border-slate-800 rounded-xl p-5 bg-[#0f1623]/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-mono text-slate-400 mb-1">
                    Cisco Networking Academy &amp; OpenEDG Python Institute • Issued March 7, 2023
                  </div>
                  <h4 className="hover-heading text-sm font-bold text-white cursor-default">
                    Python Essentials 1
                  </h4>
                  <p className="hover-text-block text-xs text-slate-400 mt-1 print-hide-extra cursor-default">
                    Python 3 fundamentals, problem solving, and standard library scripting.
                  </p>
                </div>
                <span className="hover-chip self-start sm:self-center shrink-0 px-3.5 py-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-xs font-mono text-emerald-400 no-print cursor-default">
                  Verified
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section (Hidden on 1-Page Print CV) */}
      <section id="projects" className="print-container print-hide-extra max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-4">
          <div>
            <h2 className="hover-heading text-2xl font-bold text-white cursor-default">Selected Projects</h2>
            <p className="hover-text-block text-sm text-slate-400 mt-1 cursor-default">
              Full-stack web applications, automation scripts, and STEM evaluation work.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 no-print">
            {(
              [
                { key: "all", label: "All" },
                { key: "fullstack", label: "Full-Stack" },
                { key: "stem", label: "STEM & Math" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveCategory(tab.key)}
                className={`hover-btn px-3.5 py-2 text-xs rounded-md ${
                  activeCategory === tab.key
                    ? "font-semibold bg-sky-500 text-slate-950"
                    : "font-medium bg-[#0a0e17] border border-slate-700 text-slate-300 hover:border-slate-500"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="hover-card bg-[#0f1623] border border-slate-800 rounded-xl p-5 sm:p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono font-medium px-2.5 py-0.5 rounded border bg-sky-500/10 border-sky-500/20 text-sky-400">
                    {project.badge}
                  </span>
                  <span className="text-xs font-mono text-slate-500">{project.meta}</span>
                </div>
                <h3 className="hover-heading text-base sm:text-lg font-bold text-white mb-2 cursor-default">
                  {project.title}
                </h3>
                <p className="hover-text-block text-sm text-slate-400 leading-relaxed mb-4 cursor-default">
                  {project.description}
                </p>
              </div>
              <div className="pt-4 border-t border-slate-800 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="hover-chip text-xs font-mono px-2 py-0.5 bg-[#05070a] border border-slate-800 text-slate-300 rounded cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Realistic Charcoal & Pencil Sketches Gallery */}
      <section id="artwork" className="bg-[#0a0e17]/40 border-t border-slate-800/80 py-12 sm:py-16 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-4">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-1">Creative Work</div>
              <h2 className="hover-heading text-2xl font-bold text-white cursor-default">
                Realistic Charcoal &amp; Pencil Sketches
              </h2>
              <p className="hover-text-block text-sm text-slate-400 mt-1 cursor-default">
                Realistic charcoal and pencil sketches on paper. Tap any sketch to inspect in full size.
              </p>
            </div>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-700 bg-[#0f1623] text-xs font-medium text-slate-200 hover:border-sky-500/50 hover:text-sky-400 self-start"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
              </svg>
              <span>More Sketches on Telegram</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKETCHES.map((sketch) => (
              <div
                key={sketch.id}
                onClick={() => setLightboxSketch(sketch)}
                className="hover-card group cursor-pointer bg-[#0f1623] border border-slate-800 rounded-xl overflow-hidden"
              >
                <div className="aspect-[4/3] bg-[#05070a] relative overflow-hidden flex items-center justify-center">
                  {!brokenImages[sketch.id] ? (
                    <img
                      src={sketch.src}
                      alt={sketch.alt}
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [sketch.id]: true }))
                      }
                      className="w-full h-full object-cover grayscale contrast-110 group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-center p-6 text-slate-500">
                      <svg className="w-8 h-8 mb-2 text-slate-600" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span className="text-xs font-mono">
                        Add <strong className="text-slate-300">{sketch.src}</strong>
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white transition-all duration-200 group-hover:translate-x-1.5 group-hover:text-sky-400">
                      {sketch.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">{sketch.medium}</p>
                  </div>
                  <span className="text-xs font-mono text-sky-400 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                    View &rarr;
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Let's Connect / Contact Form with Sender Validation */}
      <section id="contact" className="bg-[#0a0e17] border-t border-slate-800 py-12 sm:py-16 no-print">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="hover-heading text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3 inline-block cursor-default">
              Let&apos;s Connect
            </h2>
            <p className="hover-text-block text-slate-400 text-sm sm:text-base leading-relaxed cursor-default">
              Open to full-stack development opportunities, remote technical &amp; math work, and realistic charcoal or pencil sketch inquiries.
            </p>
          </div>

          <div className="hover-card bg-[#0f1623] border border-slate-800 rounded-xl p-5 sm:p-8">
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div className="hover-field-group group">
                <label className="block text-xs font-medium text-slate-300 mb-1.5 transition-colors group-hover:text-sky-400 group-focus-within:text-sky-400">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Enter your full name"
                  className="hover-input w-full px-3.5 py-2.5 rounded-lg bg-[#05070a] border border-slate-700 text-sm text-white focus:outline-none"
                />
              </div>

              <div className="hover-field-group group">
                <label className="block text-xs font-medium text-slate-300 mb-1.5 transition-colors group-hover:text-sky-400 group-focus-within:text-sky-400">
                  Your Email Address (Sender)
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="hover-input w-full px-3.5 py-2.5 rounded-lg bg-[#05070a] border border-slate-700 text-sm text-white focus:outline-none"
                />
              </div>

              <div className="hover-field-group group">
                <label className="block text-xs font-medium text-slate-300 mb-1.5 transition-colors group-hover:text-sky-400 group-focus-within:text-sky-400">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={4}
                  required
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Share details about a full-stack role, project, or sketch inquiry..."
                  className="hover-input w-full px-3.5 py-2.5 rounded-lg bg-[#05070a] border border-slate-700 text-sm text-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="hover-btn w-full py-3 px-4 rounded-lg bg-sky-500 hover:bg-sky-400 disabled:opacity-60 text-slate-950 text-sm font-semibold"
              >
                {submitting ? "Checking & Sending..." : "Send Message"}
              </button>

              {statusMessage && (
                <p
                  className={`text-xs ${
                    statusMessage.type === "success" ? "text-emerald-400" : "text-rose-400"
                  }`}
                >
                  {statusMessage.text}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#05070a] text-slate-500 py-8 text-xs border-t border-slate-800/80 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="hover-text-block cursor-default">
            &copy; 2026 Sabona Tolasa. Full-Stack Developer.
          </div>

          <div className="flex items-center gap-4">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="p-1.5 text-slate-400 hover:text-sky-400 transition-transform duration-200 hover:-translate-y-1"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
              </svg>
            </a>

            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram Channel"
              title="Telegram Channel"
              className="p-1.5 text-slate-400 hover:text-sky-400 transition-transform duration-200 hover:-translate-y-1"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
              </svg>
            </a>

            <a
              href="#contact"
              aria-label="Send Direct Message"
              title="Send Direct Message"
              className="p-1.5 text-slate-400 hover:text-sky-400 transition-transform duration-200 hover:-translate-y-1"
            >
              <svg className="w-5 h-5 fill-none stroke-current" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>

            <span className="text-slate-700">|</span>
            <button
              type="button"
              onClick={handleDownloadOnePageCV}
              className="text-slate-400 hover:text-sky-400 underline py-1 transition-transform duration-200 hover:-translate-y-1"
            >
              Download 1-Page CV
            </button>
          </div>
        </div>
      </footer>

      {/* Lightbox Modal for Realistic Charcoal & Pencil Sketches */}
      {lightboxSketch && (
        <div
          id="art-lightbox"
          onClick={() => setLightboxSketch(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 no-print"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full bg-[#0a0e17] border border-slate-700 rounded-xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 gap-2">
              <div className="min-w-0">
                <h4 className="text-sm font-bold text-white truncate">{lightboxSketch.title}</h4>
                <p className="text-xs text-slate-400 truncate">{lightboxSketch.medium}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxSketch(null)}
                aria-label="Close Sketch Preview"
                className="w-9 h-9 rounded-lg text-slate-400 hover:text-white hover:bg-[#0f1623] text-xl leading-none flex items-center justify-center shrink-0"
              >
                &times;
              </button>
            </div>
            <div className="bg-[#05070a] flex items-center justify-center max-h-[75vh] overflow-hidden p-2">
              <img
                src={lightboxSketch.src}
                alt={lightboxSketch.alt}
                className="max-h-[72vh] w-auto object-contain rounded grayscale contrast-110"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
