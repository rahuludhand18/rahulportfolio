import { useState } from "react";
import {
  Briefcase,
  Code2,
  ChevronDown,
  GraduationCap,
  Award,
  Maximize2,
  X,
  ExternalLink,
} from "lucide-react";

interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  badge: string;
  image: string;
  summary: string;
  skills: string[];
  verifyUrl?: string;
}

const Experience = () => {
  const [expOpen, setExpOpen] = useState(true);
  const [eduOpen, setEduOpen] = useState(true);
  const [expandedCertId, setExpandedCertId] = useState<string | null>("tns");
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  const certificates: CertificateItem[] = [
    {
      id: "tns",
      title: "Artificial Intelligence & Machine Learning",
      issuer: "TNS India Foundation",
      date: "May 2025 – Sep 2025",
      badge: "CERT ID: T120100119",
      image: "/certificates/tns-aiml.jpg",
      summary:
        "Comprehensive training in Artificial Intelligence & Machine Learning covering Core Python, Machine Learning, Deep Learning, Natural Language Processing (NLP), AI Ethics, and Soft Skills.",
      skills: [
        "Core Python",
        "Machine Learning",
        "Deep Learning",
        "NLP",
        "AI Ethics",
        "Soft Skills",
      ],
    },
    {
      id: "infosys",
      title: "Introduction to Artificial Intelligence",
      issuer: "Infosys Springboard",
      date: "December 14, 2024",
      badge: "INFOSYS VERIFIED",
      image: "/certificates/infosys-ai.jpg",
      verifyUrl: "https://verify.onwingspan.com",
      summary:
        "Course completion certification from Infosys Springboard covering modern AI concepts, intelligent problem solving, knowledge representation, and machine learning foundations.",
      skills: [
        "Artificial Intelligence",
        "Problem Solving",
        "Machine Learning",
        "Infosys Springboard",
      ],
    },
    {
      id: "php-mysql",
      title: "PHP and MySQL Training & Examination",
      issuer: "Spoken Tutorial, IIT Bombay & EduPyramids",
      date: "16 June 2025",
      badge: "CREDITS: 4 • SCORE: 75.00%",
      image: "/certificates/php-mysql-iitbombay.jpg",
      summary:
        "Spoken Tutorial certification developed at IIT Bombay with course material provided by EduPyramids, SINE, IIT Bombay. Successfully passed online examination organized at Atria Institute of Technology (AIT) with 75.00% score.",
      skills: [
        "PHP",
        "MySQL",
        "Database Architecture",
        "IIT Bombay Spoken Tutorial",
      ],
    },
    {
      id: "bluebuzz",
      title: "Basics of Python Workshop",
      issuer: "BlueBuzz & Co.",
      date: "August 2023",
      badge: "ISO 9001 CERTIFIED",
      image: "/certificates/bluebuzz-python.jpg",
      summary:
        "Hands-on ISO 9001 certified engineering workshop focusing on core Python syntax, algorithms, data structures, and modular software engineering principles.",
      skills: [
        "Python",
        "Data Structures",
        "Algorithms",
        "ISO 9001 Quality Standard",
      ],
    },
  ];

  const toggleCert = (id: string) => {
    setExpandedCertId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* ================= 1. WORK EXPERIENCE ================= */}
        <div>
          <div className="mb-6">
            <span className="text-xs uppercase tracking-[0.25em] text-zinc-400 font-bold font-orbitron block mb-1">
              01 // OPERATIONAL EXPERIENCE
            </span>
            <h2 className="text-2xl md:text-4xl font-orbitron font-extrabold text-white tracking-[0.1em] uppercase">
              Experience
            </h2>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0d0f14]/85 backdrop-blur-xl overflow-hidden shadow-[0_0_35px_rgba(0,0,0,0.8)]">
            <button
              onClick={() => setExpOpen(!expOpen)}
              className="w-full text-left p-6 md:p-8 flex items-start justify-between gap-4 hover:bg-white/[0.02] transition-colors focus:outline-none"
            >
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-700/80 flex items-center justify-center text-zinc-300">
                    <Briefcase className="w-4 h-4 text-zinc-300" />
                  </div>
                  <span className="font-orbitron font-bold text-white text-base md:text-lg tracking-wide uppercase">
                    Skyllx Technologies
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-orbitron font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    CURRENT
                  </span>
                </div>

                <div className="flex items-center gap-2.5 pl-0.5">
                  <div className="w-6 h-6 rounded-md bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400">
                    <Code2 className="w-3.5 h-3.5" />
                  </div>
                  <h3 className="text-sm md:text-base font-rajdhani font-bold text-zinc-200 tracking-wide">
                    Backend Developer Intern
                  </h3>
                </div>

                <p className="text-xs text-zinc-400 font-orbitron uppercase tracking-wider pl-9">
                  Internship | Jan 2026 – Aug 2026 • Bangalore, India
                </p>
              </div>

              <div className="p-2 rounded-lg hover:bg-zinc-800 text-zinc-400 transition-colors flex-shrink-0">
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-300 ${expOpen ? "rotate-180 text-white" : ""
                    }`}
                />
              </div>
            </button>

            {expOpen && (
              <div className="px-6 pb-6 md:px-8 md:pb-8 pt-0 space-y-4 animate-fade-in pl-6 md:pl-16">
                <div className="text-xs font-orbitron uppercase tracking-wider text-zinc-300 bg-zinc-900/90 border border-zinc-800 px-3 py-1.5 rounded-lg inline-block">
                  Project: Cology Labs – 3D Pharmaceutical Simulation Platform
                </div>

                <ul className="space-y-2 text-base text-zinc-300 font-rajdhani font-medium leading-relaxed list-disc list-outside pl-5">
                  <li>
                    Engineered modular RESTful APIs using Python and Django to power core backend workflows, request handling, and data exchange for a 3D pharmaceutical simulation platform.
                  </li>
                  <li>
                    Designed and maintained normalized PostgreSQL database schemas, optimizing ORM queries and data models to ensure reliable data management and backend service performance.
                  </li>
                  <li>
                    Provisioned Cloudflare Tunnels and ngrok to expose local development environments securely, enabling fast full-stack testing and team collaboration without additional cloud infrastructure.
                  </li>
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {["Python", "Django", "PostgreSQL", "RESTful APIs", "Cloudflare Tunnels", "Docker"].map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-orbitron font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-zinc-900/90 border border-zinc-800 text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ================= 2. EDUCATION ================= */}
        <div>
          <div className="mb-6">
            <span className="text-xs uppercase tracking-[0.25em] text-zinc-400 font-bold font-orbitron block mb-1">
              02 // ACADEMIC CREDENTIALS
            </span>
            <h2 className="text-2xl md:text-3xl font-orbitron font-extrabold text-white tracking-[0.1em] uppercase">
              Education
            </h2>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0d0f14]/85 backdrop-blur-xl overflow-hidden shadow-[0_0_35px_rgba(0,0,0,0.8)]">
            <button
              onClick={() => setEduOpen(!eduOpen)}
              className="w-full text-left p-6 md:p-8 flex items-start justify-between gap-4 hover:bg-white/[0.02] transition-colors focus:outline-none"
            >
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-700/80 flex items-center justify-center text-zinc-300">
                    <GraduationCap className="w-4 h-4 text-zinc-300" />
                  </div>
                  <span className="font-orbitron font-bold text-white text-base md:text-lg tracking-wide uppercase">
                    Atria Institute of Technology
                  </span>
                </div>

                <div className="flex items-center gap-2.5 pl-0.5">
                  <div className="w-6 h-6 rounded-md bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400">
                    <Code2 className="w-3.5 h-3.5" />
                  </div>
                  <h3 className="text-sm md:text-base font-rajdhani font-bold text-zinc-200 tracking-wide">
                    B.E. in Information Science & Engineering
                  </h3>
                </div>

                <p className="text-xs text-zinc-400 font-orbitron uppercase tracking-wider pl-9">
                  Bachelor of Engineering | Dec 2022 – May 2026 • Bangalore, India
                </p>
              </div>

              <div className="p-2 rounded-lg hover:bg-zinc-800 text-zinc-400 transition-colors flex-shrink-0">
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-300 ${eduOpen ? "rotate-180 text-white" : ""
                    }`}
                />
              </div>
            </button>

            {eduOpen && (
              <div className="px-6 pb-6 md:px-8 md:pb-8 pt-0 space-y-3 animate-fade-in pl-6 md:pl-16">
                <p className="text-base text-zinc-300 font-rajdhani font-medium leading-relaxed">
                  Focusing on Machine Learning, Distributed Systems, Object-Oriented Programming (OOP), Database Management, and Cloud Architectures.
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {["Machine Learning", "Data Structures", "PostgreSQL", "Python", "Algorithms"].map((subj) => (
                    <span
                      key={subj}
                      className="text-xs font-orbitron font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-zinc-900/90 border border-zinc-800 text-zinc-300"
                    >
                      {subj}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ================= 3. COURSES & CERTIFICATIONS ================= */}
        <div>
          <div className="mb-6">
            <span className="text-xs uppercase tracking-[0.25em] text-zinc-400 font-bold font-orbitron block mb-1">
              03 // VERIFIED CREDENTIALS
            </span>
            <h2 className="text-2xl md:text-3xl font-orbitron font-extrabold text-white tracking-[0.1em] uppercase">
              Courses & Certifications
            </h2>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0d0f14]/85 backdrop-blur-xl overflow-hidden shadow-[0_0_35px_rgba(0,0,0,0.8)] divide-y divide-white/5">
            {certificates.map((cert) => {
              const isExpanded = expandedCertId === cert.id;

              return (
                <div key={cert.id} className="transition-colors hover:bg-white/[0.02]">
                  <button
                    onClick={() => toggleCert(cert.id)}
                    className="w-full text-left p-6 md:p-7 flex items-start justify-between gap-4 focus:outline-none"
                  >
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-700/80 flex items-center justify-center text-zinc-300 flex-shrink-0">
                          <Award className="w-4 h-4 text-zinc-300" />
                        </div>
                        <span className="font-orbitron font-bold text-white text-base md:text-lg tracking-wide uppercase">
                          {cert.title}
                        </span>
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-orbitron font-bold bg-zinc-800 text-zinc-300 border border-zinc-700 uppercase tracking-wider">
                          {cert.badge}
                        </span>
                      </div>

                      <h3 className="text-sm font-semibold text-zinc-300 pl-10 font-orbitron uppercase tracking-wider">
                        {cert.issuer}
                      </h3>
                      <p className="text-xs text-zinc-400 font-orbitron uppercase tracking-wider pl-10">
                        Certification | {cert.date}
                      </p>
                    </div>

                    <div className="p-2 rounded-lg hover:bg-zinc-800 text-zinc-400 transition-colors flex-shrink-0">
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isExpanded ? "rotate-180 text-white" : ""
                        }`}
                      />
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-6 pb-6 md:px-8 md:pb-7 pt-0 space-y-4 animate-fade-in pl-6 md:pl-16">
                      <p className="text-base font-rajdhani font-medium text-zinc-300 leading-relaxed">
                        {cert.summary}
                      </p>

                      {/* Certificate Image Preview with Click-to-Enlarge */}
                      <div className="pt-2">
                        <div className="relative rounded-2xl overflow-hidden border border-zinc-700/80 bg-black/80 max-w-lg shadow-xl group cursor-pointer"
                             onClick={() => setSelectedPhoto(cert.image)}>
                          <img
                            src={cert.image}
                            alt={`${cert.title} Certificate`}
                            className="w-full max-h-64 object-contain bg-black/40 transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-900/90 text-white text-xs font-orbitron font-bold uppercase tracking-wider border border-zinc-700 shadow-lg">
                              <Maximize2 className="w-3.5 h-3.5" />
                              <span>View Certificate</span>
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Skills Tags & Verification Link */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <div className="flex flex-wrap gap-1.5">
                          {cert.skills.map((s) => (
                            <span
                              key={s}
                              className="text-[11px] font-orbitron font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-zinc-900/90 border border-zinc-800 text-zinc-300"
                            >
                              {s}
                            </span>
                          ))}
                        </div>

                        {cert.verifyUrl && (
                          <a
                            href={cert.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-orbitron font-bold text-zinc-300 hover:text-white uppercase tracking-wider transition-colors"
                          >
                            <span>Verify Credential</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Fullscreen Certificate View */}
      {selectedPhoto && (
        <div
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out animate-fade-in"
        >
          <div className="relative max-w-5xl max-h-[92vh]">
            <img
              src={selectedPhoto}
              alt="Enlarged Certificate"
              className="max-w-full max-h-[88vh] rounded-2xl border border-zinc-700 shadow-2xl object-contain bg-black"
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

export default Experience;
