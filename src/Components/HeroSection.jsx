import { lazy, Suspense, useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { MdOutlineFileDownload } from "react-icons/md";
import { FiArrowRight, FiChevronDown } from "react-icons/fi";
import { profile } from "../data/portfolio";

// The 3D scene is heavy: load it after the page is interactive.
const Spline = lazy(() => import("@splinetool/react-spline"));

const spring = (delay) => ({
  duration: 1.5,
  delay,
  type: "spring",
  stiffness: 40,
  damping: 25,
});

const heroTech = ["React", "JavaScript", "Tailwind CSS", "GSAP", "Framer Motion"];

const HeroSection = () => {
  const [sceneLoaded, setSceneLoaded] = useState(false);

  return (
    <section
      id="Home"
      className="min-h-screen bg-gradient-to-b from-violet-950 via-[#1a0b33] to-black flex items-center lg:px-24 px-6 sm:px-10 relative overflow-hidden"
    >
      {/* soft glow blobs */}
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 h-[28rem] w-[28rem] rounded-full bg-violet-600/30 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute bottom-0 right-0 h-[24rem] w-[24rem] rounded-full bg-fuchsia-600/20 blur-[120px]" />

      <div className="absolute inset-0 xl:left-[35%]">
        {!sceneLoaded && (
          <div aria-hidden className="absolute right-[10%] top-1/2 -translate-y-1/2 h-72 w-72 rounded-full bg-gradient-to-br from-violet-500/40 to-fuchsia-500/20 blur-2xl animate-float" />
        )}
        <Suspense fallback={null}>
          <Spline
            onLoad={() => setSceneLoaded(true)}
            className={`!absolute inset-0 transition-opacity duration-1000 ${sceneLoaded ? "opacity-40 xl:opacity-100" : "opacity-0"}`}
            scene="https://prod.spline.design/ZH0N0X5EF3nNQdC1/scene.splinecode"
          />
        </Suspense>
      </div>

      <div className="relative z-10 max-w-3xl pt-24 pb-16 pointer-events-none [&_a]:pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring(0.9)}
          className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm text-violet-100"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </span>
          Available for work &amp; freelance
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring(1.1)}
          className="mb-3 text-lg md:text-xl text-violet-200"
        >
          Hi, I&apos;m <span className="font-semibold text-white">{profile.name}</span> 👋
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring(1.3)}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-6"
        >
          Building fast,
          <br />
          <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent">
            reliable results
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring(1.6)}
          className="text-lg md:text-xl lg:text-2xl text-purple-200/90 max-w-2xl"
        >
          A passionate {profile.role} specialized in building interactive and
          responsive user interfaces using React.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring(1.9)}
          className="mt-9 flex flex-wrap gap-4"
        >
          <a href="#Projects" className="btn-primary group">
            View my work
            <FiArrowRight className="transition-transform group-hover:translate-x-1" />
          </a>
          <a href={profile.cvUrl} download={profile.cvFileName} className="btn-ghost group">
            <MdOutlineFileDownload size={22} className="group-hover:animate-bounce" />
            Download CV
          </a>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.3, duration: 1 }}
          className="mt-10 flex flex-wrap gap-2"
          aria-label="Main technologies"
        >
          {heroTech.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </motion.ul>
      </div>

      <motion.a
        href="#About"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 2.6 }, y: { repeat: Infinity, duration: 1.6, ease: "easeInOut" } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-1 text-xs uppercase tracking-[0.3em] text-violet-200/70 hover:text-white"
      >
        Scroll
        <FiChevronDown size={20} />
      </motion.a>
    </section>
  );
};

export default HeroSection;
