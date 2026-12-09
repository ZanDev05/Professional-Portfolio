import { useEffect, useRef, useState } from "react";

import GradientText from "@/components/ui/GradientText";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useReveal(threshold = 0.2) {
  const ref = useRef(null);
  const [state, setState] = useState(() =>
    prefersReducedMotion() ? "visible" : "below",
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setState("visible");
        else setState(entry.boundingClientRect.top < 0 ? "above" : "below");
      },
      { threshold, rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, state };
}

function Reveal({ from = "up", delay = 0, className = "", children }) {
  const { ref, state } = useReveal();
  const shown = state === "visible";

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        shown
          ? "translate-x-0 translate-y-0 opacity-100"
          : `opacity-0 ${
              from === "up"
                ? state === "above"
                  ? "-translate-y-10"
                  : "translate-y-10"
                : from === "left"
                  ? "-translate-x-12"
                  : from === "right"
                    ? "translate-x-12"
                    : ""
            }`
      } ${className}`}
      style={{ transitionDelay: shown ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}

function GrowRule({ delay = 0 }) {
  const { ref, state } = useReveal();
  const shown = state === "visible";

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={`mt-3 block h-[3px] w-16 origin-left bg-foreground transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        shown ? "scale-x-100" : "scale-x-0"
      }`}
      style={{ transitionDelay: shown ? `${delay}ms` : "0ms" }}
    />
  );
}

function Experience() {
  useEffect(() => {
    document.title = "Experience | Zandro Delgado";
  }, []);

  return (
    <section
      id="experience"
      className="relative flex min-h-svh items-center overflow-x-clip px-4 pt-28 pb-10 sm:px-6"
    >
      <div className="mx-auto grid w-full max-w-6xl items-start gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <div>
          <Reveal>
            <GradientText className="text-5xl font-bold tracking-tight sm:text-6xl">
              Experience
            </GradientText>
          </Reveal>

          <GrowRule delay={250} />

          {/* Experience content will go here */}
        </div>
      </div>
    </section>
  );
}

export default Experience;
