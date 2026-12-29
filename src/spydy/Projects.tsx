import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const standingSpiderImg = "/assets/spydy_stand-BwBM-zCr.png";
const webImg = "/assets/web1-770H2sSx.png";

const projects = [
  {
    title: "Spider-Man Interactive Portfolio",
    description: "An immersive comic-inspired personal portfolio featuring a dual-layer cursor spotlight mask reveal, counter-intersecting kinetic marquees, and dynamic physics-driven pendulum animations.",
    tags: ["React 18", "JavaScript", "Tailwind CSS", "GSAP"],
    link: "https://github.com/aradhyathate",
  },
  {
    title: "Bank Management System",
    description: "Multi-window event-driven desktop GUI connected to a normalized MySQL database featuring PIN validation, transaction ledger, and mini-statement generation.",
    tags: ["Java", "Java Swing", "JDBC", "MySQL"],
    link: "https://github.com/aradhyathate/BankManagementSystem",
  },
  {
    title: "CampusDate",
    description: "Exclusive verified-student campus dating PWA featuring OTP/OAuth onboarding, private Student ID uploads, a 3-slot message request economy, and real-time 1-on-1 chat.",
    tags: ["Next.js 16", "React 19", "Supabase", "Tailwind CSS"],
    link: "https://campusdate-taupe.vercel.app/main",
  },
  {
    title: "Space Invaders Arcade",
    description: "Classic 2D arcade game recreation running dedicated timer thread game loops, bounding-box collision matrices, and progressive wave difficulty.",
    tags: ["Java", "Java Swing", "2D Engine", "OOP"],
    link: "https://github.com/aradhyathate/SpaceInvaders",
  },
  {
    title: "Pac-Man Classic Game",
    description: "Tile-based 2D arcade simulation featuring custom ghost state machine AI (Chase, Scatter, Frightened), collision detection, and score management.",
    tags: ["Java", "Java Swing", "OOP", "Game AI"],
    link: "https://github.com/aradhyathate",
  },
  {
    title: "J.A.R.V.I.S. AI Assistant",
    description: "Iron Man-inspired AI desktop assistant powered by Groq and Cohere with continuous voice control, real-time web intelligence, computer vision, aircraft radar, and a PyQt5 HUD.",
    tags: ["Python", "PyQt5", "Groq", "Cohere"],
    link: "https://github.com/aradhyathate/Jarvis-",
  },
];

export const Projects: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const webRef = useRef<HTMLImageElement>(null);
  const spiderRef = useRef<HTMLDivElement>(null);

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
          ".project-item",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "back.out(1.4)" },
          "-=0.3"
        )
        .fromTo(spiderRef.current, { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "back.out(1.7)" }, "-=0.4");

      gsap.set(webRef.current, { transformOrigin: "top right" });
      gsap.to(webRef.current, { rotation: 8, repeat: -1, yoyo: true, duration: 6, ease: "sine.inOut" });
      gsap.to(webRef.current, { scale: 1.1, opacity: 0.07, repeat: -1, yoyo: true, duration: 4, ease: "sine.inOut" });

      gsap.to(spiderRef.current, { y: -10, repeat: -1, yoyo: true, duration: 2.5, ease: "sine.inOut" });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative w-full bg-white text-gray-900 py-16 px-6 md:px-16 lg:px-24 flex flex-col items-center justify-center overflow-hidden border-t border-gray-100"
    >
      <div className="absolute top-0 right-0 pointer-events-none overflow-hidden z-0">
        <img
          ref={webRef}
          src={webImg}
          alt="Background Web"
          className="w-[500px] h-[500px] md:w-[700px] md:h-[700px] object-contain opacity-[0.04] mix-blend-multiply translate-x-1/4 -translate-y-1/4"
        />
      </div>

      <div
        ref={spiderRef}
        className="absolute bottom-0 left-4 md:left-12 z-30 pointer-events-none"
      >
        <img
          src={standingSpiderImg}
          alt="Standing Spider-Man"
          className="w-32 md:w-48 h-auto object-contain drop-shadow-2xl"
        />
      </div>

      <div ref={headerRef} className="flex flex-col items-center text-center mb-10 z-10">
        <span className="text-[#a31515] font-bold uppercase text-[10px] md:text-xs tracking-[0.2em] mb-2">
          Featured Works
        </span>
        <h2
          className="text-3xl md:text-5xl font-black tracking-tighter uppercase italic text-gray-900"
          style={{ textShadow: "2px 2px 0px #fca5a5" }}
        >
          PROJECTS.
        </h2>
        <div className="w-12 h-1 bg-[#a31515] mt-2 rounded-full" />
      </div>

      <div className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 z-10">
        {projects.map((proj, idx) => (
          <a
            key={idx}
            href={proj.link}
            target="_blank"
            rel="noreferrer"
            className="project-item group relative bg-gray-50/90 backdrop-blur-sm border border-gray-200 hover:border-[#a31515] p-6 rounded-2xl transition-all duration-300 flex flex-col justify-between cursor-pointer overflow-hidden shadow-sm hover:shadow-[0_10px_25px_rgba(163,21,21,0.15)] transform hover:-translate-y-1"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-[#a31515] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />

            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-black uppercase tracking-tight text-gray-900 group-hover:text-[#a31515] transition-colors duration-300">
                  {proj.title}
                </h3>
                <svg
                  className="w-5 h-5 text-gray-400 group-hover:text-[#a31515] transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </div>
              <p className="text-xs md:text-sm text-gray-600 leading-relaxed font-medium mb-6">
                {proj.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-200/60">
              {proj.tags.map((tag, tagIdx) => (
                <span
                  key={tagIdx}
                  className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-white border border-gray-200 text-gray-600 group-hover:border-[#a31515]/30 group-hover:text-[#a31515] rounded-md transition-colors duration-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};
