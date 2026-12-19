import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

const canUseCustomCursor = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const CustomCursor = () => {
  const [enabled] = useState(canUseCustomCursor);
  const cursorRef = useRef(null);
  const cursorBorderRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;
    const cursor = cursorRef.current;
    const cursorBorder = cursorBorderRef.current;
    document.documentElement.classList.add("has-custom-cursor");

    gsap.set([cursor, cursorBorder], { xPercent: -50, yPercent: -50 });
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.2, ease: "power3.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.2, ease: "power3.out" });
    const xToBorder = gsap.quickTo(cursorBorder, "x", { duration: 0.5, ease: "power3.out" });
    const yToBorder = gsap.quickTo(cursorBorder, "y", { duration: 0.5, ease: "power3.out" });

    const onMove = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
      xToBorder(e.clientX);
      yToBorder(e.clientY);
    };
    const onDown = () => gsap.to(cursorBorder, { scale: 0.6, duration: 0.2 });
    const onUp = () => gsap.to(cursorBorder, { scale: 1, duration: 0.2 });
    // Grow the ring when hovering anything clickable.
    const onOver = (e) => {
      const interactive = e.target.closest("a, button, input, textarea, [role='button']");
      gsap.to(cursorBorder, { scale: interactive ? 1.8 : 1, opacity: interactive ? 0.9 : 0.5, duration: 0.25 });
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("mouseover", onOver);
    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("mouseover", onOver);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={cursorRef}
        aria-hidden
        className="rounded-full fixed top-0 left-0 w-[14px] h-[14px] bg-white pointer-events-none z-[999] mix-blend-difference"
      />
      <div
        ref={cursorBorderRef}
        aria-hidden
        className="rounded-full fixed top-0 left-0 w-[40px] h-[40px] border border-white pointer-events-none z-[998] mix-blend-difference opacity-50"
      />
    </>
  );
};

export default CustomCursor;
