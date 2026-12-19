import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaBriefcase } from "react-icons/fa";
import { FiCheckCircle } from "react-icons/fi";
import { experiences } from "../data/portfolio";
import Starfield from "./Starfield";

gsap.registerPlugin(ScrollTrigger);

const ExperienceSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".exp-title", { y: 80, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%", toggleActions: "play none none reverse" },
      });
      gsap.fromTo(".exp-line", { scaleY: 0 }, {
        scaleY: 1,
        transformOrigin: "top",
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 60%", toggleActions: "play none none reverse" },
      });
      gsap.fromTo(".exp-item, .exp-point", { x: -40, opacity: 0 }, {
        x: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 60%", toggleActions: "play none none reverse" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="Experience"
      className="min-h-screen bg-gradient-to-b from-black via-[#12081f] to-purple-950 flex flex-col items-center justify-center px-6 py-28 overflow-hidden"
    >
      <Starfield count={40} />

      <div className="exp-title relative z-10 mb-16 text-center">
        <span className="eyebrow">Where I&apos;ve worked</span>
        <h2 className="section-title mt-3 drop-shadow-[0_0_15px_rgba(168,85,247,0.6)]">Professional Experience</h2>
      </div>

      <ol className="relative z-10 w-full max-w-3xl">
        <span aria-hidden className="exp-line absolute left-5 top-2 bottom-2 w-[2px] bg-gradient-to-b from-violet-400 via-fuchsia-400 to-transparent" />
        {experiences.map((exp) => (
          <li key={exp.role + exp.company} className="relative pl-16 pb-4">
            <span className="exp-item absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-500 shadow-[0_0_25px_rgba(168,85,247,0.7)] ring-4 ring-black">
              <FaBriefcase className="text-white" aria-hidden />
            </span>

            <div className="exp-item rounded-3xl glass p-6 md:p-8 transition-shadow duration-500 hover:shadow-[0_0_40px_rgba(147,51,234,0.3)]">
              <h3 className="font-display text-xl md:text-2xl font-bold text-white">{exp.role}</h3>
              <p className="mt-1 font-medium text-violet-300">{exp.company}</p>

              <ul className="mt-5 space-y-3">
                {exp.points.map((point) => (
                  <li key={point} className="exp-point flex gap-3 text-purple-100/85 leading-relaxed">
                    <FiCheckCircle className="mt-1 shrink-0 text-fuchsia-300" aria-hidden />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Skills used">
                {exp.tags.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default ExperienceSection;
