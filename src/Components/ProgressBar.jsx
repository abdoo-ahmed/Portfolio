import { useEffect, useRef } from "react";

// Thin gradient bar at the top of the page showing scroll progress.
const ProgressBar = () => {
  const fillRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      if (fillRef.current) fillRef.current.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div aria-hidden className="fixed top-0 left-0 z-[60] h-[3px] w-full bg-transparent">
      <div
        ref={fillRef}
        className="h-full w-full origin-left bg-gradient-to-r from-fuchsia-500 via-violet-500 to-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.8)]"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
};

export default ProgressBar;
