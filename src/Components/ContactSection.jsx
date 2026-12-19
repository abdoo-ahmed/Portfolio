import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import { FiSend, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import { profile, socials } from "../data/portfolio";
import { socialIcons } from "./icons";

gsap.registerPlugin(ScrollTrigger);

const contactCards = socials.filter((s) => ["email", "whatsapp", "linkedin"].includes(s.id));
const cardValue = {
  email: profile.email,
  whatsapp: "Chat with me",
  linkedin: "Connect with me",
};

const inputClass =
  "w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-purple-200/40 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-500/40";

const ContactSection = () => {
  const sectionRef = useRef(null);
  const circleRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  useEffect(() => {
    const ctx = gsap.context(() => {
      const circle = circleRef.current;
      const coverScale = () => (Math.hypot(window.innerWidth, window.innerHeight) / circle.offsetWidth) * 1.1;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "top top",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      tl.fromTo(circle, { scale: 1, backgroundColor: "#ffffff" }, { scale: () => coverScale() / 3, backgroundColor: "#9333EA", ease: "power1.inOut", duration: 0.5 })
        .to(circle, { scale: coverScale, backgroundColor: "#2e1065", ease: "power1.inOut", duration: 0.5 })
        .fromTo(".contact-reveal", { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, duration: 0.3 }, 0.7);
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(profile.formspree, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="Contact" ref={sectionRef} className="min-h-screen overflow-hidden bg-black flex items-center py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div ref={circleRef} className="h-32 w-32 rounded-full bg-white shadow-[0_0_60px_20px_rgba(233,213,255,0.25)]" />
      </div>

      <div className="container relative z-10 mx-auto grid gap-12 px-6 lg:grid-cols-2 lg:px-16 items-center">
        <div>
          <span className="contact-reveal eyebrow">Contact</span>
          <h2 className="contact-reveal mt-3 font-display text-4xl md:text-6xl font-bold leading-tight text-white">
            Let&apos;s build something{" "}
            <span className="bg-gradient-to-r from-violet-200 to-fuchsia-200 bg-clip-text text-transparent">great together</span>
          </h2>
          <p className="contact-reveal mt-5 max-w-lg text-lg text-purple-100/80">
            I&apos;m always open to collaboration, freelancing, or just a friendly hello! Drop me a message and
            I&apos;ll get back to you soon.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {contactCards.map((c) => {
              const Icon = socialIcons[c.id];
              return (
                <li key={c.id} className="contact-reveal">
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-2xl glass p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-300/50 hover:bg-white/10"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white">
                      <Icon aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs uppercase tracking-wider text-purple-200/60">{c.label}</span>
                      <span className="block truncate text-sm font-medium text-white">{cardValue[c.id]}</span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <form
          onSubmit={handleSubmit}
          action={profile.formspree}
          method="POST"
          className="contact-reveal rounded-3xl glass bg-black/30 p-6 md:p-8 shadow-2xl space-y-4"
        >
          <h3 className="font-display text-2xl font-bold text-white">Send me a message</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-purple-100">Name</span>
              <input type="text" name="name" autoComplete="name" placeholder="Your name" required className={inputClass} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-purple-100">Email</span>
              <input type="email" name="email" autoComplete="email" placeholder="you@example.com" required className={inputClass} />
            </label>
          </div>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-purple-100">Message</span>
            <textarea name="message" rows="5" placeholder="Tell me about your project…" required className={`${inputClass} resize-none`} />
          </label>

          <button type="submit" disabled={status === "sending"} className="btn-primary w-full disabled:opacity-60">
            {status === "sending" ? "Sending…" : "Send message"} <FiSend />
          </button>

          <p role="status" aria-live="polite" className="min-h-[1.5rem] text-sm">
            {status === "sent" && (
              <span className="flex items-center gap-2 text-emerald-300">
                <FiCheckCircle /> Thanks! Your message has been sent.
              </span>
            )}
            {status === "error" && (
              <span className="flex items-center gap-2 text-rose-300">
                <FiAlertCircle /> Something went wrong — please email me directly.
              </span>
            )}
          </p>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
