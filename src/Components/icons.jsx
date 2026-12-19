import {
  FaFacebookF,
  FaGithub,
  FaLinkedinIn,
  FaWhatsapp,
  FaEnvelope,
  FaPhone,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaGitAlt,
} from "react-icons/fa";
import { SiJquery, SiTailwindcss } from "react-icons/si";
import { HiUserGroup } from "react-icons/hi2";

export const socialIcons = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  whatsapp: FaWhatsapp,
  facebook: FaFacebookF,
  email: FaEnvelope,
  phone: FaPhone,
};

export const skillIcons = {
  HTML: { Icon: FaHtml5, color: "text-orange-500" },
  CSS: { Icon: FaCss3Alt, color: "text-blue-500" },
  JavaScript: { Icon: FaJs, color: "text-yellow-400" },
  jQuery: { Icon: SiJquery, color: "text-blue-300" },
  Bootstrap: { Icon: FaBootstrap, color: "text-purple-400" },
  Tailwind: { Icon: SiTailwindcss, color: "text-sky-400" },
  React: { Icon: FaReact, color: "text-cyan-400" },
  Git: { Icon: FaGitAlt, color: "text-orange-600" },
  GitHub: { Icon: FaGithub, color: "text-gray-200" },
  Teamwork: { Icon: HiUserGroup, color: "text-green-400" },
};
