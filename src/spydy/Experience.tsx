import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const webImg = "/assets/web1-770H2sSx.png";
const spiderIcon = "/assets/spydy-DLbFrGCQ.png";

interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  status: "Currently Working" | "Completed";
  isCurrent: boolean;
  description: string;
  tags: string[];
  meta?: string;
}

const experiences: ExperienceItem[] = [
  {
    role: "Technical Head",
    organization: "ProbCoder Hub (ProbCoder.com) • Core Team",
    period: "Oct 2025 – Present",
    location: "Virtual / Collaborative",
    status: "Currently Working",
    isCurrent: true,
    description:
      "Selected as a Core Team Member and Technical Head to empower students to explore technology, innovation, and personal growth. Managing community operations, conducting technical events, and guiding upcoming community projects to keep learning practical and impactful.",
    tags: ["Leadership", "Core Team", "Community Ops", "Technical Events"],
    meta: "Appointed: 19 Oct 2025",
  },
  {
    role: "JavaScript Web Developer Intern",
    organization: "EWB Edutech Pvt. Ltd. (EWB Courses)",
    period: "Sep 2026 – Oct 2026 · 1 Month",
    location: "Virtual / Pan India",
    status: "Completed",
    isCurrent: false,
    description:
      "Completed a 1-month JavaScript Web Development internship selected through the AICTE National Internship Portal. Attended mentor-led sessions, completed weekly assessments and assigned tasks, and delivered a real-world final project in JavaScript web development.",
    tags: ["JavaScript", "Web Development", "Real-World Project", "AICTE Internship"],
    meta: "Cert ID: EWB/INT/2026/0320 · Issued 16 Oct 2026",
  },
];

export const Experience: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const webRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      })
        .fromTo(headerRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" })
        .fromTo(
          ".experience-item",
          { y: 30, opacity: 0, x: -15 },
          { y: 0, opacity: 1, x: 0, duration: 0.6, stagger: 0.15, ease: "back.out(1.4)" },
          "-=0.3"
        );

      gsap.to(webRef.current, {
        scale: 1.08,
        opacity: 0.06,
        repeat: -1,
        yoyo: true,
        duration: 5,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full bg-white text-gray-900 py-16 px-6 md:px-16 lg:px-24 flex flex-col items-center justify-center overflow-hidden border-t border-gray-100"
    >
      <style>{`
        @keyframes expPing {
          75%, 100% { transform: scale(2.1); opacity: 0; }
        }
        @keyframes expPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.45; }
        }
        .exp-timeline-line {
          position: absolute;
          left: 11px;
          top: 28px;
          bottom: 28px;
          width: 2px;
          background: linear-gradient(to bottom, #a31515 0%, rgba(163, 21, 21, 0.4) 60%, #e5e7eb 100%);
          pointer-events: none;
        }
        .exp-row {
          display: flex;
          align-items: flex-start;
          gap: 16px;
        }
        .exp-card-head {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 14px;
        }
        .exp-card-meta-col {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 6px;
          flex-shrink: 0;
        }
        .exp-card-foot {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding-top: 12px;
          border-top: 1px solid rgba(229, 231, 235, 0.7);
        }
        .exp-mono {
          font-family: 'JetBrains Mono', monospace;
        }
        .exp-node-ping {
          position: absolute;
          inset: 0;
          border-radius: 9999px;
          background: #a31515;
          opacity: 0.6;
          animation: expPing 1.6s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        .exp-status-dot {
          width: 6px;
          height: 6px;
          border-radius: 9999px;
          background: #ffffff;
          animation: expPulse 1.8s ease-in-out infinite;
        }
        .exp-badge-completed {
          background: #ffffff;
          color: #374151;
          border: 1px solid #e5e7eb;
          transition: all 0.3s ease;
        }
        .group:hover .exp-badge-completed {
          background: #000000;
          color: #ffffff;
          border-color: #000000;
        }
        .exp-card-web {
          width: 480px;
          height: 480px;
          object-fit: contain;
          opacity: 0.04;
          mix-blend-mode: multiply;
          transform: translateX(-33%);
        }
        .exp-loc-meta {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          text-align: left;
        }
        @media (min-width: 640px) {
          .exp-card-head {
            flex-direction: row;
            align-items: flex-start;
            justify-content: space-between;
          }
          .exp-card-meta-col {
            align-items: flex-end;
          }
        }
        @media (min-width: 960px) {
          .exp-loc-meta {
            text-align: right;
            margin-left: auto;
          }
        }
        @media (min-width: 768px) {
          .exp-row {
            gap: 24px;
          }
          .exp-card-web {
            width: 650px;
            height: 650px;
          }
        }
      `}</style>

      <div
        className="absolute left-0 pointer-events-none overflow-hidden z-0"
        style={{ top: "50%", transform: "translateY(-50%)" }}
      >
        <img
          ref={webRef}
          src={webImg}
          alt="Background Web"
          className="exp-card-web"
        />
      </div>

      <div ref={headerRef} className="flex flex-col items-center text-center mb-10 z-10">
        <span className="text-[#a31515] font-bold uppercase text-[10px] md:text-xs tracking-[0.2em] mb-2 flex items-center gap-1.5">
          <img src={spiderIcon} alt="Spider" className="w-4 h-4 object-contain" />
          Journey &amp; Roles
        </span>
        <h2
          className="text-3xl md:text-5xl font-black tracking-tighter uppercase italic text-gray-900"
          style={{ textShadow: "2px 2px 0px #fca5a5" }}
        >
          EXPERIENCE.
        </h2>
        <div className="w-12 h-1 bg-[#a31515] mt-2 rounded-full" />
      </div>

      <div className="w-full max-w-4xl relative z-10">
        <div className="exp-timeline-line" />

        <div className="flex flex-col gap-6">
          {experiences.map((exp, idx) => (
            <div key={idx} className="experience-item exp-row relative">
              {/* Timeline node */}
              <div
                className="relative z-10 shrink-0 flex items-center justify-center"
                style={{ width: "24px", marginTop: "26px" }}
              >
                {exp.isCurrent ? (
                  <span className="relative flex items-center justify-center" style={{ width: "16px", height: "16px" }}>
                    <span className="exp-node-ping" />
                    <span
                      className="relative rounded-full"
                      style={{
                        width: "14px",
                        height: "14px",
                        background: "#a31515",
                        border: "2px solid #ffffff",
                        boxShadow: "0 0 10px rgba(163, 21, 21, 0.65)",
                      }}
                    />
                  </span>
                ) : (
                  <span
                    className="rounded-full shadow-sm"
                    style={{
                      width: "14px",
                      height: "14px",
                      background: "#ffffff",
                      border: "3px solid #a31515",
                    }}
                  />
                )}
              </div>

              {/* Experience card matching project & contact UI */}
              <div className="group relative flex-1 bg-gray-50/90 backdrop-blur-sm border border-gray-200 hover:border-[#a31515] p-6 rounded-2xl transition-all duration-300 overflow-hidden shadow-sm hover:shadow-[0_10px_25px_rgba(163,21,21,0.15)] transform hover:-translate-y-1">
                <div className="absolute top-0 left-0 w-full h-1 bg-[#a31515] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />

                <div className="exp-card-head">
                  <div>
                    <h3 className="text-lg font-black uppercase tracking-tight text-gray-900 group-hover:text-[#a31515] transition-colors duration-300">
                      {exp.role}
                    </h3>
                    <p className="text-xs md:text-sm font-bold text-[#a31515] tracking-wide" style={{ marginTop: "2px" }}>
                      {exp.organization}
                    </p>
                  </div>

                  <div className="exp-card-meta-col">
                    <span
                      className={`inline-flex items-center gap-1.5 font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm ${
                        exp.isCurrent ? "text-white" : "exp-badge-completed"
                      }`}
                      style={{
                        fontSize: "10px",
                        ...(exp.isCurrent ? { background: "#a31515" } : {}),
                      }}
                    >
                      {exp.isCurrent && <span className="exp-status-dot" />}
                      {exp.status}
                    </span>
                    <span className="exp-mono font-semibold text-gray-500" style={{ fontSize: "11px" }}>
                      {exp.period}
                    </span>
                  </div>
                </div>

                <p className="text-xs md:text-sm text-gray-600 leading-relaxed font-medium" style={{ marginBottom: "18px" }}>
                  {exp.description}
                </p>

                <div className="exp-card-foot">
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-white border border-gray-200 text-gray-600 group-hover:border-[#a31515]/30 group-hover:text-[#a31515] rounded-md transition-colors duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="exp-loc-meta text-gray-500">
                    <div>{exp.location}</div>
                    {exp.meta && <div>{exp.meta}</div>}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
