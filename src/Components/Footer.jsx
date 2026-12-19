import { FiArrowUp } from "react-icons/fi";
import { navItems, profile, socials } from "../data/portfolio";
import { socialIcons } from "./icons";

const Footer = () => (
  <footer className="relative border-t border-white/10 bg-black">
    <div className="container mx-auto flex flex-col items-center gap-6 px-6 py-10 md:flex-row md:justify-between lg:px-16">
      <div className="text-center md:text-left">
        <p className="font-display text-lg font-bold text-white">{profile.name}</p>
        <p className="text-sm text-purple-200/60">
          © {new Date().getFullYear()} · Built with React, Tailwind CSS &amp; GSAP
        </p>
      </div>

      <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-gray-400">
        {navItems.map((item) => (
          <a key={item} href={`#${item}`} className="hover:text-white transition-colors">
            {item}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-3">
        {socials.map((s) => {
          const Icon = socialIcons[s.id];
          return (
            <a
              key={s.id}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-gray-300 transition-all hover:border-violet-400 hover:text-white hover:shadow-[0_0_15px_rgba(139,92,246,0.6)]"
            >
              <Icon className="h-4 w-4" />
            </a>
          );
        })}
        <a
          href="#Home"
          aria-label="Back to top"
          className="ml-2 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-500 text-white transition-transform hover:-translate-y-1"
        >
          <FiArrowUp />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
