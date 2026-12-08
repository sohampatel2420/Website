import React from "react";

const skillCategories = [
  {
    title: "Generative AI & LLMs",
    tag: "01",
    skills: [
      { name: "RAG", icon: "fa-solid fa-book-open", color: "#7B68EE" },
      { name: "LangGraph", icon: "fa-solid fa-diagram-project", color: "#38bdf8" },
      { name: "LangChain", icon: "fa-solid fa-link", color: "#2dd4bf" },
      { name: "AI Agents", icon: "fa-solid fa-robot", color: "#10A37F" },
      { name: "Tool Calling", icon: "fa-solid fa-screwdriver-wrench", color: "#fbbf24" },
      { name: "MCP", icon: "fa-solid fa-plug", color: "#e879f9" },
      { name: "Prompt Engineering", icon: "fa-solid fa-terminal", color: "#34d399" },
      { name: "Embeddings", icon: "fa-solid fa-vector-square", color: "#22d3ee" },
      { name: "Vector Search", icon: "fa-solid fa-magnifying-glass", color: "#a78bfa" },
      { name: "Semantic Caching", icon: "fa-solid fa-layer-group", color: "#f472b6" },
      { name: "Ollama", icon: "fa-solid fa-microchip", color: "#00D4AA" },
      { name: "Groq / Gemini / Cohere", icon: "fa-solid fa-comments", color: "#10A37F" },
    ],
  },
  {
    title: "LLM Ops & Safety",
    tag: "02",
    skills: [
      { name: "LLM Evaluation", icon: "fa-solid fa-clipboard-check", color: "#4ade80" },
      { name: "RAGAS", icon: "fa-solid fa-scale-balanced", color: "#38bdf8" },
      { name: "LLM-as-Judge", icon: "fa-solid fa-gavel", color: "#fbbf24" },
      { name: "Langfuse", icon: "fa-solid fa-eye", color: "#f472b6" },
      { name: "OpenTelemetry", icon: "fa-solid fa-satellite-dish", color: "#a78bfa" },
      { name: "Guardrails", icon: "fa-solid fa-shield-halved", color: "#34d399" },
      { name: "Prompt-Injection Detection", icon: "fa-solid fa-user-shield", color: "#FF6D5A" },
      { name: "Fallback & Circuit Breaker", icon: "fa-solid fa-rotate", color: "#22d3ee" },
      { name: "Rate Limiting", icon: "fa-solid fa-gauge-high", color: "#e879f9" },
    ],
  },
  {
    title: "Machine Learning & Data Science",
    tag: "03",
    skills: [
      { name: "Python", icon: "fa-brands fa-python", color: "#3776AB" },
      { name: "SQL", icon: "fa-solid fa-database", color: "#4479A1" },
      { name: "Scikit-learn", icon: "fa-solid fa-brain", color: "#F89939" },
      { name: "TensorFlow", icon: "fa-solid fa-network-wired", color: "#FF6F00" },
      { name: "Pandas", icon: "fa-solid fa-table", color: "#150458" },
      { name: "NumPy", icon: "fa-solid fa-calculator", color: "#013243" },
      { name: "Matplotlib / Seaborn", icon: "fa-solid fa-chart-line", color: "#4C72B0" },
      { name: "NLP", icon: "fa-solid fa-language", color: "#34d399" },
      { name: "Regression & Classification", icon: "fa-solid fa-tags", color: "#1E90FF" },
      { name: "Feature Engineering", icon: "fa-solid fa-gears", color: "#fbbf24" },
      { name: "Whisper (STT)", icon: "fa-solid fa-microphone", color: "#a78bfa" },
    ],
  },
  {
    title: "Backend & Frontend",
    tag: "04",
    skills: [
      { name: "FastAPI", icon: "fa-solid fa-bolt", color: "#009688" },
      { name: "REST APIs", icon: "fa-solid fa-server", color: "#38bdf8" },
      { name: "Pydantic", icon: "fa-solid fa-check-double", color: "#E92063" },
      { name: "SQLAlchemy / Alembic", icon: "fa-solid fa-database", color: "#D71F00" },
      { name: "PostgreSQL", icon: "fa-solid fa-database", color: "#4169E1" },
      { name: "Redis", icon: "fa-solid fa-memory", color: "#DC382D" },
      { name: "Qdrant", icon: "fa-solid fa-cubes", color: "#DC244C" },
      { name: "SSE Streaming", icon: "fa-solid fa-wave-square", color: "#22d3ee" },
      { name: "JWT Auth", icon: "fa-solid fa-key", color: "#fbbf24" },
      { name: "Next.js", icon: "fa-solid fa-n", color: "#ffffff" },
      { name: "React", icon: "fa-brands fa-react", color: "#61DAFB" },
      { name: "Tailwind CSS", icon: "fa-solid fa-wind", color: "#38BDF8" },
      { name: "TanStack Query / Zustand", icon: "fa-solid fa-arrows-rotate", color: "#FF4154" },
    ],
  },
  {
    title: "DevOps, Testing & Tools",
    tag: "05",
    skills: [
      { name: "Docker", icon: "fa-brands fa-docker", color: "#2496ED" },
      { name: "GitHub Actions CI/CD", icon: "fa-brands fa-github", color: "#ffffff" },
      { name: "AWS", icon: "fa-brands fa-aws", color: "#FF9900" },
      { name: "Railway", icon: "fa-solid fa-train", color: "#a78bfa" },
      { name: "Git", icon: "fa-brands fa-git-alt", color: "#F05032" },
      { name: "pytest", icon: "fa-solid fa-vial", color: "#0A9EDC" },
      { name: "Playwright", icon: "fa-solid fa-masks-theater", color: "#2EAD33" },
      { name: "mypy", icon: "fa-solid fa-spell-check", color: "#2a6db2" },
      { name: "n8n", icon: "fa-solid fa-sitemap", color: "#FF6D5A" },
      { name: "Claude Code / Cursor", icon: "fa-solid fa-code", color: "#D97757" },
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="section-h px-6 md:px-20 justify-center">
      <div className="content-wrap w-full max-w-5xl flex flex-col items-center">
        {/* Section header — matching About section style */}
        <div className="flex items-center gap-4 mb-14 self-start">
          <div className="w-12 h-px bg-white/30" />
          <span className="text-[10px] tracking-[0.4em] font-light text-white/50 uppercase">
            AI Engineering Stack
          </span>
        </div>

        <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-white leading-[1.1] tracking-tight self-start mb-14">
          Tools I <span className="font-bold">build AI with.</span>
        </h2>

        {/* Skill containers */}
        <div className="skills-containers-wrap">
          {skillCategories.map((cat, idx) => (
            <div key={idx} className="skill-container-outer">
              {/* SVG orbiting star — same technique as hamburger ring */}
              <svg className="skill-star-ring" viewBox="0 0 1200 200" preserveAspectRatio="none">
                <rect
                  x="1" y="1" width="1198" height="198"
                  rx="16" ry="16"
                  fill="none"
                  className="star-ring-bg"
                  strokeWidth="1"
                />
                <rect
                  x="1" y="1" width="1198" height="198"
                  rx="16" ry="16"
                  fill="none"
                  className="star-ring-dash"
                  strokeWidth="2"
                  strokeDasharray="40 2752"
                  strokeLinecap="round"
                />
              </svg>

              {/* Inner content */}
              <div className="skill-container-inner">
                {/* Header row — always visible */}
                <div className="skill-container-header">
                  <div className="skill-container-tag">{cat.tag}</div>
                  <span className="skill-container-title">{cat.title}</span>
                  <div className="skill-container-line" />
                  <svg
                    className="skill-container-chevron"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                    />
                  </svg>
                </div>

                {/* Skills grid — revealed on hover */}
                <div className="skill-chips-grid">
                  {cat.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="skill-chip"
                      style={{ "--chip-color": skill.color }}
                    >
                      <i className={`skill-chip-icon ${skill.icon}`} />
                      <span className="skill-chip-name">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
