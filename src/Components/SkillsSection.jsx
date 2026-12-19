import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { skillGroups } from "../data/portfolio";
import { skillIcons } from "./icons";
import Starfield from "./Starfield";

gsap.registerPlugin(ScrollTrigger);

const SkillsSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".skills-title", { y: 80, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%", toggleActions: "play none none reverse" },
      });
      gsap.fromTo(".skill-card", { y: 60, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 65%", toggleActions: "play none none reverse" },
      });
      gsap.fromTo(".skill-item", { scale: 0.6, opacity: 0 }, {
        scale: 1,
        opacity: 1,
        duration: 0.6,
        stagger: 0.06,
        delay: 0.3,
        ease: "back.out(1.7)",
        scrollTrigger: { trigger: sectionRef.current, start: "top 65%", toggleActions: "play none none reverse" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="Skills"
      className="min-h-screen bg-gradient-to-b from-[#2a1650] via-black to-violet-950 overflow-hidden flex flex-col items-center justify-center px-6 py-28"
    >
      <Starfield count={50} />

      <div className="skills-title relative z-10 mb-16 text-center">
        <span className="eyebrow">What I work with</span>
        <h2 className="section-title mt-3 drop-shadow-[0_0_15px_rgba(147,51,234,0.6)]">My Skills</h2>
      </div>

      <div className="relative z-10 grid w-full max-w-6xl gap-6 md:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="skill-card group rounded-3xl glass p-6 transition-[box-shadow,border-color] duration-500 hover:border-violet-400/40 hover:shadow-[0_0_40px_rgba(147,51,234,0.35)]"
          >
            <h3 className="mb-5 font-display text-lg font-bold text-white">{group.title}</h3>
            <ul className="grid grid-cols-2 gap-3">
              {group.items.map((name) => {
                const { Icon, color } = skillIcons[name];
                return (
                  <li
                    key={name}
                    className="skill-item flex items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.03] px-3 py-3 transition-colors duration-300 hover:border-violet-400/40 hover:bg-violet-500/10"
                  >
                    <Icon className={`text-2xl shrink-0 ${color}`} aria-hidden />
                    <span className="text-sm font-medium text-purple-100">{name}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
