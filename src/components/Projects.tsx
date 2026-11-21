import { useState } from "react";
import {
  ExternalLink,
  ChevronDown,
  Github,
  Globe,
  Maximize2,
  X,
} from "lucide-react";

interface ProjectItem {
  id: string;
  badge: string;
  badgeGradient: string;
  title: string;
  tagline: string;
  summary: string;
  liveUrl?: string;
  githubUrl?: string;
  bullets: string[];
  tech: string[];
  images: string[];
}

const Projects = () => {
  const [expandedId, setExpandedId] = useState<string | null>("cology");
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [activeImageIndices, setActiveImageIndices] = useState<Record<string, number>>({
    cology: 0,
    estateflow: 0,
    morsecode: 0,
    "adaptive-learning": 0,
  });

  // Batman tactical styling: strictly NO YELLOW in badges or highlights
  const projects: ProjectItem[] = [
    {
      id: "cology",
      badge: "CL",
      badgeGradient: "from-emerald-700 to-zinc-900",
      title: "Cology Labs — 3D Pharma Platform",
      tagline: "Engineered core backend workflows, normalized database schemas, and data exchange APIs.",
      summary: "LIVE PHARMACEUTICAL SIMULATION PLATFORM WITH DJANGO, POSTGRESQL & CLOUDFLARE TUNNELS.",
      liveUrl: "https://cologylabs.com/",
      bullets: [
        "Engineered modular RESTful APIs using Python and Django to power core backend workflows, request handling, and data exchange for a 3D pharmaceutical simulation platform.",
        "Designed and maintained normalized PostgreSQL database schemas, optimizing ORM queries and data models to ensure reliable data management and backend service performance.",
        "Provisioned Cloudflare Tunnels and ngrok to expose local development environments securely for seamless full-stack testing.",
      ],
      tech: ["Python", "Django", "PostgreSQL", "Cloudflare Tunnels", "Docker", "RESTful APIs"],
      images: [
        "/projects/cologylabs/cology-1.png",
        "/projects/cologylabs/cology-2.png",
      ],
    },
    {
      id: "cognify",
      badge: "CA",
      badgeGradient: "from-cyan-800 to-slate-950",
      title: "CognifyAI (AskYourBook)",
      tagline: "AI-powered PDF document summarization and question-answering RAG web application.",
      summary: "RETRIEVAL-AUGMENTED GENERATION (RAG) WITH CHROMADB & SENTENCETRANSFORMERS.",
      githubUrl: "https://github.com/rahuludhand18/askyourbook",
      bullets: [
        "Built an end-to-end Retrieval-Augmented Generation (RAG) pipeline using LangChain and ChromaDB to enable document-based question answering and contextual summarization.",
        "Generated dense vector embeddings using SentenceTransformers (MiniLM) to power high-precision semantic similarity search across unstructured text.",
        "Refined context-retrieval workflows to surface relevant document chunks and deliver source-grounded Large Language Model (LLM) responses with minimal hallucination.",
      ],
      tech: ["Python", "LangChain", "ChromaDB", "SentenceTransformers", "LLMs", "Streamlit"],
      images: [],
    },
    {
      id: "estateflow",
      badge: "EF",
      badgeGradient: "from-blue-800 to-slate-950",
      title: "Estate Flow",
      tagline: "Multi-tenant property management SaaS backend.",
      summary: "DJANGO MICROSERVICES WITH ROLE-BASED ACCESS CONTROL (RBAC) & DOCKER COMPOSE.",
      githubUrl: "https://github.com/rahuludhand18/estate-flow-backend",
      bullets: [
        "Structured a multi-tenant SaaS backend using Django microservices, PostgreSQL, and RESTful APIs to manage user authentication and Role-Based Access Control (RBAC).",
        "Containerized backend microservices with Docker Compose and configured an API Gateway to isolate tenant-specific data workflows and standardize deployment environments.",
      ],
      tech: ["Python", "Django", "PostgreSQL", "Docker Compose", "RESTful APIs", "RBAC"],
      images: [
        "/projects/estate-flow/estate-1.png",
        "/projects/estate-flow/estate-2.png",
        "/projects/estate-flow/estate-3.png",
      ],
    },
    {
      id: "morsecode",
      badge: "MC",
      badgeGradient: "from-zinc-700 to-zinc-950",
      title: "Morse Code Authentication System",
      tagline: "Contactless multi-factor authentication via facial recognition and eye-blinks.",
      summary: "COMPUTER VISION MFA WITH FACIAL RECOGNITION & MORSE CODE DECODING.",
      githubUrl: "https://github.com/rahuludhand18/estate-flow-backend",
      bullets: [
        "Created a real-time facial recognition and eye-blink detection system using Python, OpenCV, and Dlib for contactless identity verification.",
        "Programmed a blink-based Morse code decoder to translate eye-movement sequences into a secure, hands-free verification input.",
        "Unified password verification, One-Time Password (OTP), facial recognition, and Morse code input into a single Multi-Factor Authentication (MFA) login workflow.",
      ],
      tech: ["Python", "OpenCV", "Dlib", "Facial Recognition", "Morse Decoding", "MFA"],
      images: [
        "/projects/morse-code-auth/morse-1.jpeg",
        "/projects/morse-code-auth/morse-2.jpeg",
        "/projects/morse-code-auth/morse-3.jpeg",
        "/projects/morse-code-auth/morse-4.jpeg",
        "/projects/morse-code-auth/morse-5.jpeg",
        "/projects/morse-code-auth/morse-6.jpeg",
      ],
    },
    {
      id: "adaptive-learning",
      badge: "AL",
      badgeGradient: "from-teal-800 to-slate-950",
      title: "AI Adaptive Learning Management System",
      tagline: "Intelligent personalized learning workflows and dynamic student evaluation.",
      summary: "AI-POWERED ADAPTIVE CURRICULUM & PREDICTIVE STUDENT PERFORMANCE ENGINE.",
      githubUrl: "https://github.com/rahuludhand18/AI-Adaptive-learning",
      bullets: [
        "Built an intelligent adaptive learning platform utilizing predictive machine learning models to dynamically adjust student curriculum paths and study pace based on real-time comprehension.",
        "Engineered modular RESTful backend services to handle personalized dynamic quizzes, automated performance feedback, and learning metric dashboards.",
        "Implemented vector-based topic recommendation and mastery tracking to enhance knowledge retention and targeted concept reviews.",
      ],
      tech: ["Python", "Machine Learning", "FastAPI", "PostgreSQL", "Adaptive Algorithms", "Docker"],
      images: [
        "/projects/ai-adaptive-learning/adaptive-1.png",
        "/projects/ai-adaptive-learning/adaptive-2.png",
        "/projects/ai-adaptive-learning/adaptive-3.png",
        "/projects/ai-adaptive-learning/adaptive-4.png",
      ],
    },
  ];

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const handleSelectImageIndex = (projectId: string, index: number) => {
    setActiveImageIndices((prev) => ({ ...prev, [projectId]: index }));
  };

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <span className="text-xs uppercase tracking-[0.2em] text-zinc-400 font-semibold font-mono block mb-2">
            DEPLOYED SYSTEMS // CODE ARCHIVE
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Projects
          </h2>
        </div>

        {/* Clean Batman armor list container with dividers */}
        <div className="rounded-2xl border border-white/10 bg-[#0d0f14]/85 backdrop-blur-xl overflow-hidden shadow-[0_0_35px_rgba(0,0,0,0.8)] divide-y divide-white/5">
          {projects.map((project) => {
            const isExpanded = expandedId === project.id;
            const currentImgIndex = activeImageIndices[project.id] || 0;
            const hasImages = project.images && project.images.length > 0;
            const currentImage = hasImages ? project.images[currentImgIndex] : null;

            return (
              <div key={project.id} className="transition-colors hover:bg-white/[0.02]">
                {/* Main Row */}
                <div className="p-6 md:p-8 flex items-start gap-4">
                  {/* Left thumbnail monogram / icon badge */}
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.badgeGradient} border border-white/10 flex items-center justify-center text-white font-bold text-sm tracking-wider shadow-md flex-shrink-0 mt-0.5`}
                  >
                    {project.badge}
                  </div>

                  {/* Center Content */}
                  <div
                    onClick={() => toggleExpand(project.id)}
                    className="flex-1 cursor-pointer select-none space-y-1.5"
                  >
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-lg md:text-xl font-bold text-white tracking-tight">
                        {project.title}
                      </h3>
                      {project.liveUrl && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          LIVE PROJECT
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-zinc-300 font-normal">
                      {project.tagline}
                    </p>
                    <p className="text-[11px] font-mono tracking-wider uppercase text-zinc-400 pt-0.5">
                      {project.summary}
                    </p>
                  </div>

                  {/* Right Action Controls: Live/GitHub Link & Accordion Chevron */}
                  <div className="flex items-center gap-2 flex-shrink-0 pt-1">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Visit Live Project (cologylabs.com)"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 transition-all hover:scale-105"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Live</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="View GitHub Repository"
                        className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all hover:scale-110"
                      >
                        <Github className="w-4 h-4 text-zinc-300" />
                      </a>
                    )}

                    <button
                      onClick={() => toggleExpand(project.id)}
                      aria-label="Toggle details"
                      className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isExpanded ? "rotate-180 text-white" : ""
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Expanded Details: Bullets, Tech tags, & Photos gallery */}
                {isExpanded && (
                  <div className="px-6 pb-6 md:px-8 md:pb-8 pt-0 space-y-4 animate-fade-in pl-6 md:pl-20">
                    {/* Bullets */}
                    <ul className="space-y-2 text-sm text-zinc-300 leading-relaxed list-disc list-outside pl-5">
                      {project.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-zinc-900/90 border border-zinc-800 text-zinc-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Display Uploaded Project Screenshots if available */}
                    {hasImages && currentImage && (
                      <div className="pt-3 space-y-3">
                        <div className="relative rounded-2xl overflow-hidden border border-zinc-700/80 bg-black/80 shadow-xl group">
                          <img
                            src={currentImage}
                            alt={`${project.title} screenshot ${currentImgIndex + 1}`}
                            className="w-full max-h-96 object-contain bg-black/60 transition-transform duration-300"
                          />

                          {/* Enlarge button overlay */}
                          <button
                            onClick={() => setSelectedPhoto(currentImage)}
                            title="Click to enlarge"
                            className="absolute top-3 right-3 p-2 rounded-xl bg-black/80 hover:bg-black text-white border border-zinc-700 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Maximize2 className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Thumbnail Selector if multiple images exist */}
                        {project.images.length > 1 && (
                          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
                            {project.images.map((img, imgIdx) => (
                              <button
                                key={imgIdx}
                                onClick={() => handleSelectImageIndex(project.id, imgIdx)}
                                className={`relative w-16 h-12 rounded-lg overflow-hidden border-2 flex-shrink-0 transition-all ${
                                  imgIdx === currentImgIndex
                                    ? "border-zinc-300 scale-105 shadow-[0_0_12px_rgba(255,255,255,0.2)]"
                                    : "border-zinc-800 opacity-60 hover:opacity-100"
                                }`}
                              >
                                <img
                                  src={img}
                                  alt="thumb"
                                  className="w-full h-full object-cover"
                                />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* View All on GitHub Button */}
        <div className="mt-10 text-center">
          <a
            href="https://github.com/rahuludhand18"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-mono font-semibold bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-700/80 hover:border-zinc-500 text-zinc-200 transition-all hover:scale-105 shadow-md"
          >
            <Github className="w-4 h-4 text-zinc-300" />
            <span>View all on Github</span>
            <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
          </a>
        </div>
      </div>

      {/* Lightbox Modal for Fullscreen Photo View */}
      {selectedPhoto && (
        <div
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out animate-fade-in"
        >
          <div className="relative max-w-5xl max-h-[90vh]">
            <img
              src={selectedPhoto}
              alt="Enlarged preview"
              className="max-w-full max-h-[85vh] rounded-2xl border border-zinc-700 shadow-2xl object-contain"
            />
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute -top-3 -right-3 p-2 rounded-full bg-zinc-900 text-white border border-zinc-700 shadow-lg hover:bg-zinc-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
