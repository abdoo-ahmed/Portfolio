import { useEffect, useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import { navItems, profile, socials } from "../data/portfolio";
import { socialIcons } from "./icons";

const headerSocials = socials.filter((s) =>
  ["github", "linkedin", "whatsapp", "facebook"].includes(s.id)
);

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav link of the section currently in view.
  useEffect(() => {
    const sections = navItems
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setIsMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        isMenuOpen
          ? "bg-[#0b0614]/95 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/30"
          : scrolled
          ? "bg-black/60 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/30"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
        <motion.a
          href="#Home"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.3, type: "spring", stiffness: 100, damping: 25 }}
          className="flex items-center gap-3"
          aria-label={`${profile.name} — back to top`}
        >
          <span className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-display font-bold text-xl shadow-lg shadow-violet-900/50">
            A
          </span>
          <span className="hidden sm:inline whitespace-nowrap font-display font-bold text-lg xl:text-xl text-white">
            {profile.name}
          </span>
        </motion.a>

        <nav aria-label="Main" className="lg:flex hidden items-center gap-1 rounded-full glass px-2 py-1.5">
          {navItems.map((item, index) => (
            <motion.a
              key={item}
              href={`#${item}`}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + index * 0.1, type: "spring", stiffness: 100, damping: 20 }}
              aria-current={active === item ? "page" : undefined}
              className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-300 ${
                active === item ? "text-white" : "text-gray-300 hover:text-white"
              }`}
            >
              {active === item && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-violet-600/70"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              {item}
            </motion.a>
          ))}
        </nav>

        <div className="lg:flex hidden items-center gap-4">
          {headerSocials.map((s, i) => {
            const Icon = socialIcons[s.id];
            return (
              <motion.a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.3 + i * 0.08, type: "spring", stiffness: 100, damping: 20 }}
                className="hidden xl:block text-gray-300 hover:text-violet-300 transition-colors duration-300"
              >
                <Icon className="w-5 h-5" />
              </motion.a>
            );
          })}
          <motion.a
            href="#Contact"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.6, type: "spring", stiffness: 100, damping: 15 }}
            className="ml-2 whitespace-nowrap rounded-full bg-white px-5 py-2 text-sm font-bold text-violet-700 transition-all duration-300 hover:bg-violet-600 hover:text-white hover:shadow-[0_0_25px_rgba(139,92,246,0.6)]"
          >
            Hire Me
          </motion.a>
        </div>

        <motion.button
          whileTap={{ scale: 0.8 }}
          onClick={() => setIsMenuOpen((o) => !o)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          className="lg:hidden rounded-lg p-2 text-gray-200 hover:bg-white/10"
        >
          {isMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
        </motion.button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden"
          >
            <div className="px-4 pb-6 pt-2 space-y-5">
              <nav aria-label="Mobile" className="flex flex-col">
                {navItems.map((item) => (
                  <a
                    key={item}
                    href={`#${item}`}
                    onClick={() => setIsMenuOpen(false)}
                    className={`rounded-lg px-3 py-3 font-medium transition-colors ${
                      active === item ? "bg-violet-600/30 text-white" : "text-gray-300 hover:bg-white/5"
                    }`}
                  >
                    {item}
                  </a>
                ))}
              </nav>
              <div className="flex items-center justify-between border-t border-white/10 pt-5">
                <div className="flex gap-5">
                  {headerSocials.map((s) => {
                    const Icon = socialIcons[s.id];
                    return (
                      <a
                        key={s.id}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="text-gray-300 hover:text-violet-300"
                      >
                        <Icon className="w-5 h-5" />
                      </a>
                    );
                  })}
                </div>
                <a href="#Contact" onClick={() => setIsMenuOpen(false)} className="btn-primary !px-5 !py-2 text-sm">
                  Hire Me
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
