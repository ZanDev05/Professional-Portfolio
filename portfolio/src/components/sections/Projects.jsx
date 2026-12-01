import { useEffect, useRef, useState } from "react";
import {
  SiC,
  SiDjango,
  SiDotnet,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { TbBrandCSharp } from "react-icons/tb";

import GradientText from "@/components/ui/GradientText";
import LogoLoop from "@/components/ui/LogoLoop";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const MOTION =
  "transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

const HIDDEN = {
  up: { below: "translate-y-10", above: "-translate-y-10" },
};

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
      className={`${MOTION} ${
        shown
          ? "translate-x-0 translate-y-0 opacity-100"
          : `opacity-0 ${HIDDEN[from][state]}`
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
      className={`mt-3 block h-[3px] w-16 origin-left bg-foreground ${MOTION} ${
        shown ? "scale-x-100" : "scale-x-0"
      }`}
      style={{ transitionDelay: shown ? `${delay}ms` : "0ms" }}
    />
  );
}

const logos = [
  { node: <SiJavascript />, title: "JavaScript" },
  { node: <SiTypescript />, title: "TypeScript" },
  { node: <SiPython />, title: "Python" },
  { node: <SiC />, title: "C" },
  { node: <FaJava />, title: "Java" },
  { node: <TbBrandCSharp />, title: "C#" },
  { node: <SiReact />, title: "React.js" },
  { node: <SiTailwindcss />, title: "Tailwind CSS" },
  { node: <SiHtml5 />, title: "HTML5" },
  { node: <SiDjango />, title: "Django REST Framework" },
  { node: <SiDotnet />, title: "ASP.NET" },
  { node: <SiSupabase />, title: "Supabase" },
  { node: <SiGithub />, title: "GitHub" },
];

const logosReversed = [...logos].reverse();

const loopProps = {
  logoHeight: 40,
  gap: 64,
  speed: 70,
  pauseOnHover: true,
  scaleOnHover: true,
  fadeOut: true,
  fadeOutColor: "var(--background)",
};

function LogoDivider() {
  return (
    <div className="relative z-0 space-y-6 overflow-x-clip py-10 text-muted-foreground transition-colors hover:text-foreground">
      <LogoLoop
        {...loopProps}
        logos={logos}
        direction="right"
        ariaLabel="Technologies I work with"
      />
      <LogoLoop
        {...loopProps}
        logos={logosReversed}
        direction="left"
        ariaLabel="More technologies I work with"
      />
    </div>
  );
}

function Projects() {
  return (
    <>
      <LogoDivider />

      <section
        id="projects"
        className="relative flex min-h-svh scroll-mt-0 items-start overflow-x-clip px-4 pt-28 pb-20 sm:px-6"
      >
        <div className="mx-auto w-full max-w-6xl">
          <Reveal>
            <GradientText className="text-5xl font-bold tracking-tight sm:text-6xl">
              Projects
            </GradientText>
          </Reveal>
          <GrowRule delay={250} />

          {/* Projects will go here */}
        </div>
      </section>
    </>
  );
}

export default Projects;
