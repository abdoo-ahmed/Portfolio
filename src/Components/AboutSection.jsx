import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiArrowRight } from "react-icons/fi";
import { profile, stats } from "../data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const makeOrbs = () =>
  Array.from({ length: 10 }, (_, i) => ({
    size: 10 + i * 3,
    opacity: 0.1 + Math.random() * 0.25,
    top: Math.random() * 100,
    left: Math.random() * 100,
  }));

const AboutSection = () => {
  const sectionRef = useRef(null);
  const [orbs] = useState(makeOrbs);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".about-reveal", { y: 60, opacity: 0, filter: "blur(8px)" }, {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 65%", toggleActions: "play none none reverse" },
      });

      gsap.utils.toArray(".about-orb").forEach((orb, index) => {
        const dir = index % 2 === 0 ? 1 : -1;
        gsap.to(orb, {
          x: dir * (100 + index * 20),
          y: dir * -50 + index * 10,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5 + (index % 3) * 0.25,
          },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="About"
      ref={sectionRef}
      className="min-h-screen overflow-hidden bg-gradient-to-b from-black to-[#2a1650] py-28 flex items-center"
    >
      <div aria-hidden className="absolute inset-0 overflow-hidden">
        {orbs.map((o, i) => (
          <span
            key={i}
            className="about-orb absolute rounded-full bg-white"
            style={{ width: o.size, height: o.size, opacity: o.opacity, top: `${o.top}%`, left: `${o.left}%` }}
          />
        ))}
      </div>

      <div className="container relative mx-auto px-6 lg:px-16 grid items-center gap-14 lg:grid-cols-[1fr_1.2fr]">
        <div className="about-reveal relative mx-auto w-full max-w-sm">
          <div aria-hidden className="absolute inset-6 rounded-[2rem] bg-gradient-to-br from-violet-600 to-fuchsia-500 blur-3xl opacity-40" />
          <div className="relative overflow-hidden rounded-[2rem] glass p-2">
            <div className="rounded-[1.6rem] bg-gradient-to-b from-violet-500/30 via-violet-900/20 to-transparent">
              <img
                className="mx-auto h-[24rem] sm:h-[28rem] object-contain object-bottom"
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                loading="lazy"
              />
            </div>
          </div>
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full glass bg-black/60 px-5 py-2 text-sm font-semibold text-violet-100 shadow-xl">
            💻 {profile.role}
          </div>
        </div>

        <div>
          <span className="about-reveal eyebrow">Get to know me</span>
          <h2 className="about-reveal section-title !text-left mt-3 mb-6">About Me</h2>
          <div className="space-y-4 text-base md:text-lg leading-relaxed text-purple-100/85">
            <p className="about-reveal">
              Hi, I&apos;m <strong className="text-white">{profile.name}</strong> — a passionate web
              developer dedicated to crafting dynamic and responsive web applications. I specialize in
              front-end technologies and aim to deliver seamless user experiences that leave a lasting
              impression.
            </p>
            <p className="about-reveal">
              My toolkit includes HTML5, CSS3, JavaScript, Bootstrap, Tailwind, jQuery, and React. I&apos;m
              always exploring new technologies and refining my skills to stay ahead in the fast-paced world
              of web development.
            </p>
          </div>

          <dl className="about-reveal mt-10 grid grid-cols-3 gap-3 sm:gap-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl glass p-4 text-center">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl sm:text-4xl font-bold bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-transparent">
                  {s.value}
                </dd>
                <p aria-hidden className="mt-1 text-xs sm:text-sm text-purple-200/70">
                  {s.label}
                </p>
              </div>
            ))}
          </dl>

          <div className="about-reveal mt-10">
            <a href="#Contact" className="btn-primary group">
              Let&apos;s work together
              <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
