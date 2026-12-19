import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import { projects } from "../data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const pad = (n) => String(n).padStart(2, "0");

const ProjectCard = ({ project, index }) => (
  <article className="project-card group relative flex shrink-0 flex-col overflow-hidden rounded-3xl glass lg:h-[min(62vh,600px)] lg:w-[min(84vw,1100px)] lg:flex-row">
    <a
      href={project.live}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open live demo of ${project.title}`}
      className="relative block bg-black/40 p-3 sm:p-4 lg:w-[58%]"
    >
      <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d0a16]">
        <div aria-hidden className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
          <span className="ml-3 truncate rounded-md bg-white/5 px-3 py-0.5 text-[11px] text-gray-400">
            {project.live.replace(/^https?:\/\//, "").replace(/\/$/, "")}
          </span>
        </div>
        <div className="relative flex-1 overflow-hidden">
          <img
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            loading="lazy"
            className="project-image h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-violet-950/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span className="btn-primary !py-2 text-sm">
              Visit site <FiExternalLink />
            </span>
          </div>
        </div>
      </div>
    </a>

    <div className="flex flex-1 flex-col justify-center gap-4 p-6 xl:p-10">
      <div className="flex items-center gap-3">
        <span className="font-display text-5xl font-bold text-white/10 lg:text-7xl">{pad(index + 1)}</span>
        {project.badge && <span className="chip !border-fuchsia-400/40 !text-fuchsia-200">{project.badge}</span>}
      </div>
      <h3 className="font-display text-2xl font-bold text-white lg:text-3xl">{project.title}</h3>
      <p className="text-purple-100/75 leading-relaxed">{project.description}</p>
      <ul className="flex flex-wrap gap-2" aria-label="Technologies">
        {project.tags.map((t) => (
          <li key={t} className="chip">
            {t}
          </li>
        ))}
      </ul>
      <div className="mt-2 flex flex-wrap gap-3">
        <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-primary !px-5 !py-2.5 text-sm">
          <FiExternalLink /> Live demo
        </a>
        <a href={project.code} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-5 !py-2.5 text-sm">
          <FiGithub /> Source code
        </a>
      </div>
    </div>
  </article>
);

const ProjectsSection = () => {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const trackRef = useRef(null);
  const counterRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1024px)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      ({ conditions }) => {
        gsap.fromTo(".projects-heading", { y: 80, opacity: 0 }, {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%", toggleActions: "play none none reverse" },
        });

        if (!conditions.isDesktop || conditions.reduceMotion) {
          gsap.utils.toArray(".project-card").forEach((card) => {
            gsap.fromTo(card, { y: 60, opacity: 0 }, {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: { trigger: card, start: "top 85%", toggleActions: "play none none reverse" },
            });
          });
          return;
        }

        const track = trackRef.current;
        const distance = () => track.scrollWidth - window.innerWidth;
        const total = projects.length;

        const horizontal = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: pinRef.current,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const i = Math.round(self.progress * (total - 1));
              if (counterRef.current) counterRef.current.textContent = pad(i + 1);
              if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`;
            },
          },
        });

        gsap.utils.toArray(".project-card").forEach((card) => {
          gsap.fromTo(
            card.querySelector(".project-image"),
            { scale: 1.25 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                containerAnimation: horizontal,
                start: "left right",
                end: "center center",
                scrub: true,
              },
            }
          );
        });
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} id="Projects" className="bg-gradient-to-b from-violet-950 via-[#0b0614] to-black">
      <div ref={pinRef} className="flex flex-col justify-center overflow-hidden py-24 lg:h-screen lg:pb-0 lg:pt-20">
        <div className="projects-heading container mx-auto mb-10 flex flex-col items-center gap-4 px-6 lg:mb-6 lg:flex-row lg:items-end lg:justify-between lg:px-16">
          <div className="text-center lg:text-left">
            <span className="eyebrow">Selected work</span>
            <h2 className="section-title mt-3 lg:!text-left">Featured Projects</h2>
          </div>
          <div className="hidden lg:flex items-center gap-4 text-sm text-purple-200/70">
            <span className="font-display text-2xl font-bold text-white">
              <span ref={counterRef}>01</span>
              <span className="text-white/30"> / {pad(projects.length)}</span>
            </span>
            <span className="h-[3px] w-40 overflow-hidden rounded-full bg-white/10">
              <span
                ref={barRef}
                className="block h-full w-full origin-left bg-gradient-to-r from-violet-500 to-fuchsia-500"
                style={{ transform: "scaleX(0)" }}
              />
            </span>
          </div>
        </div>

        <div
          ref={trackRef}
          className="grid gap-8 px-6 md:grid-cols-2 lg:flex lg:w-max lg:gap-10 lg:px-16 lg:pr-[11vw]"
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
