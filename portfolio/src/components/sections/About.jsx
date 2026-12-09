import { lazy, Suspense, useEffect, useRef, useState } from "react";
import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiC,
  SiOpenjdk,
  SiSharp,
  SiReact,
  SiTailwindcss,
  SiBootstrap,
  SiHtml5,
  SiCss,
  SiDjango,
  SiDotnet,
  SiPostgresql,
  SiMysql,
  SiSupabase,
  SiGit,
  SiGithub,
  SiVercel,
  SiRender,
} from "react-icons/si";

import GradientText from "@/components/ui/GradientText";
import profilePicture from "@/assets/profile_picture_raw.jpg";
import Logo from "@/assets/favicon.svg";

const Lanyard = lazy(() => import("@/components/ui/Lanyard"));

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const stack = [
  {
    layer: "Programming Languages",
    tools: [
      {
        name: "Javascript",
        icon: SiJavascript,
        light: "#B39B00",
        dark: "#F7DF1E",
      },
      {
        name: "Typescript",
        icon: SiTypescript,
        light: "#3178C6",
        dark: "#5B9BE0",
      },
      { name: "Python", icon: SiPython, light: "#3776AB", dark: "#6BA6DB" },
      { name: "C Programming", icon: SiC, light: "#00599C", dark: "#659AD2" },
      { name: "Java", icon: SiOpenjdk, light: "#C26E00", dark: "#F89820" },
      { name: "C#", icon: SiSharp, light: "#68217A", dark: "#B574B0" },
    ],
  },
  {
    layer: "Interfaces & Styling",
    tools: [
      { name: "React.js", icon: SiReact, light: "#0A8FB5", dark: "#61DAFB" },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        light: "#0891B2",
        dark: "#22D3EE",
      },
      {
        name: "Bootstrap 5",
        icon: SiBootstrap,
        light: "#7952B3",
        dark: "#A98BE0",
      },
      { name: "HTML 5", icon: SiHtml5, light: "#C73E1D", dark: "#F2704A" },
      { name: "CSS 3", icon: SiCss, light: "#1572B6", dark: "#4DA3E8" },
    ],
  },
  {
    layer: "Backend Framework",
    tools: [
      {
        name: "Django Rest Framework",
        icon: SiDjango,
        light: "#1F8A62",
        dark: "#44B78B",
      },
      {
        name: "ASP.NET Core",
        icon: SiDotnet,
        light: "#512BD4",
        dark: "#9B82F0",
      },
    ],
  },
  {
    layer: "Database Management",
    tools: [
      {
        name: "Postgresql",
        icon: SiPostgresql,
        light: "#2F5AC7",
        dark: "#6C8FEF",
      },
      { name: "MySql", icon: SiMysql, light: "#35688C", dark: "#5BA0D0" },
      { name: "Supabase", icon: SiSupabase, light: "#1F9D63", dark: "#3ECF8E" },
    ],
  },
  {
    layer: "Tools & Platforms",
    tools: [
      { name: "Git", icon: SiGit, light: "#D43E20", dark: "#F46A4E" },
      { name: "GitHub", icon: SiGithub, light: "#181717", dark: "#FFFFFF" },
      { name: "Vercel", icon: SiVercel, light: "#000000", dark: "#FFFFFF" },
      { name: "Render", icon: SiRender, light: "#1A1A1A", dark: "#FFFFFF" },
    ],
  },
];

const education = [
  {
    school: "Cebu Technological University – Main Campus",
    program: "Bachelor of Science in Information Technology",
    label: "College, year 4 of 4",
    expected: "Expected graduation: July 2027",
    years: 4,
    done: 3,
    current: true,
  },
  {
    school: "University of Cebu – Banilad Campus",
    program: "TVL – Information and Communications Technology",
    label: "Senior high, completed",
    years: 2,
    done: 2,
  },
];

function useMediaQuery(query) {
  const [matches, setMatches] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches,
  );

  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => setMatches(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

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

function Reveal({ delay = 0, className = "", children }) {
  const { ref, state } = useReveal();
  const shown = state === "visible";

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        shown
          ? "translate-y-0 opacity-100"
          : `opacity-0 ${
              state === "above" ? "-translate-y-10" : "translate-y-10"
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

function FlowLine({ delay = 0 }) {
  const { ref, state } = useReveal(0.05);
  const shown = state === "visible";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="absolute top-[11px] -bottom-[31px] -left-[19px] w-px bg-border"
    >
      <span
        className={`block h-full w-full origin-top bg-[#5b4bdb] dark:bg-[#8b7cf6] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          shown ? "scale-y-100" : "scale-y-0"
        }`}
        style={{ transitionDelay: shown ? `${delay}ms` : "0ms" }}
      />
    </div>
  );
}

function TechStackPanel() {
  return (
    <div className="flex h-full flex-col border border-border bg-card/60 p-4 backdrop-blur-sm sm:p-5">
      <GradientText className="text-2xl font-bold tracking-tight">
        My Current Tech Stack
      </GradientText>

      <div className="mt-5 space-y-5 pl-6">
        {stack.map(({ layer, tools }, i) => (
          <div key={layer} className="relative">
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-6 z-10 size-2.5 border-2 border-[#5b4bdb] bg-background dark:border-[#8b7cf6]"
            />

            {i < stack.length - 1 && <FlowLine delay={i * 150 + 400} />}

            <h3 className="font-heading text-sm font-semibold text-foreground">
              {layer}
            </h3>

            <ul className="mt-2 flex flex-wrap gap-1.5">
              {tools.map(({ name, icon: Icon, light, dark }) => (
                <li
                  key={name}
                  style={{ "--brand-l": light, "--brand-d": dark }}
                  className="group inline-flex items-center gap-1.5 border border-border bg-secondary/50 px-2 py-1.5 font-mono text-xs text-foreground transition-[transform,border-color,background-color] duration-300 ease-out [--brand:var(--brand-l)] hover:scale-105 hover:border-[color:var(--brand)] hover:bg-secondary motion-reduce:transition-none motion-reduce:hover:scale-100 dark:[--brand:var(--brand-d)]"
                >
                  <Icon
                    aria-hidden="true"
                    className="size-4 text-[color:var(--brand)]"
                  />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function YearBar({ total, done, current }) {
  return (
    <div aria-hidden="true" className="flex gap-1">
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={`h-1.5 flex-1 ${
            i < done
              ? "bg-[#5b4bdb] dark:bg-[#8b7cf6]"
              : current && i === done
                ? "bg-[#5b4bdb]/40 dark:bg-[#8b7cf6]/40 motion-safe:animate-pulse"
                : "bg-border"
          }`}
        />
      ))}
    </div>
  );
}

function EducationPanel() {
  return (
    <div className="flex h-full flex-col border border-border bg-card/60 p-4 backdrop-blur-sm sm:p-5">
      <GradientText className="text-2xl font-bold tracking-tight">
        Education
      </GradientText>

      <div className="mt-5 space-y-5 pl-6">
        {education.map((item, i) => (
          <div key={item.school} className="relative">
            <span
              aria-hidden="true"
              className={`absolute top-1.5 -left-6 z-10 size-2.5 border-2 border-[#5b4bdb] dark:border-[#8b7cf6] ${
                item.current
                  ? "bg-[#5b4bdb] dark:bg-[#8b7cf6]"
                  : "bg-background"
              }`}
            />

            {i < education.length - 1 && <FlowLine delay={500} />}

            <h3 className="font-heading text-base leading-snug font-semibold text-foreground">
              {item.school}
            </h3>

            <p className="mt-1 text-sm text-foreground/80">{item.program}</p>

            <div className="mt-2.5 flex items-center gap-3">
              <div className="w-20 shrink-0">
                <YearBar
                  total={item.years}
                  done={item.done}
                  current={item.current}
                />
              </div>

              <span className="font-mono text-xs text-foreground/70">
                {item.label}
              </span>
            </div>

            {item.expected && (
              <p className="mt-1.5 font-mono text-xs text-foreground">
                {item.expected}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function About() {
  useEffect(() => {
    document.title = "About Me | Zandro Delgado";
  }, []);
  const sectionRef = useRef(null);
  const isLg = useMediaQuery("(min-width: 1024px)");

  const lanyard = useReveal(0.1);
  const lanyardShown = lanyard.state === "visible";
  const [lanyardSeen, setLanyardSeen] = useState(false);

  if (lanyardShown && !lanyardSeen) setLanyardSeen(true);

  const [anchor, setAnchor] = useState(0.75);

  useEffect(() => {
    if (!isLg) return;

    const section = sectionRef.current;
    const column = lanyard.ref.current;

    if (!section || !column) return;

    const update = () => {
      const s = section.getBoundingClientRect();
      const c = column.getBoundingClientRect();

      if (!s.width) return;

      const x = (c.left + c.width / 2 - s.left) / s.width;
      setAnchor(Math.min(0.95, Math.max(0.05, x)));
    };

    update();

    const observer = new ResizeObserver(update);
    observer.observe(section);
    observer.observe(column);

    return () => observer.disconnect();
  }, [isLg, lanyard.ref]);

  const lanyardProps = {
    frontImage: profilePicture,
    backImage: Logo,
    size: 0.5,
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative flex min-h-svh items-center overflow-x-clip px-4 pt-28 pb-10 sm:px-6"
    >
      <div className="mx-auto grid w-full max-w-6xl items-start gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_21rem]">
        {/* About */}
        <div className="lg:col-start-1 lg:row-start-1">
          <Reveal>
            <GradientText className="text-5xl font-bold tracking-tight sm:text-6xl">
              About Me
            </GradientText>
          </Reveal>

          <GrowRule delay={250} />

          <div className="mt-5 max-w-2xl space-y-4 text-lg leading-relaxed text-foreground/85">
            <Reveal delay={100}>
              <p>
                I’m Zandro Francis J. Delgado, a fourth-year{" "}
                <strong className="font-semibold text-foreground">
                  Bachelor of Science in Information Technology
                </strong>{" "}
                student at Cebu Technological University – Main Campus, focused
                on backend development, database management, and full-stack
                applications.
              </p>
            </Reveal>

            <Reveal delay={150}>
              <p>
                I learn best by building. I enjoy solving technical problems and
                creating systems that meet practical needs, and I’m looking for
                an internship where I can keep growing through real project
                work.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Lanyard column */}
        <div
          ref={lanyard.ref}
          className="relative h-[520px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-[30rem] lg:self-center"
        >
          {!isLg && lanyardSeen && (
            <div
              className={`absolute inset-y-0 -right-4 -left-4 sm:-right-6 sm:-left-6 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                lanyardShown ? "opacity-100" : "opacity-0"
              }`}
              style={{ transitionDelay: lanyardShown ? "200ms" : "0ms" }}
            >
              <Suspense fallback={null}>
                <Lanyard
                  {...lanyardProps}
                  anchor="center"
                  className="h-full w-full"
                />
              </Suspense>
            </div>
          )}
        </div>

        {/* Tech stack + education, side by side */}
        <div className="grid gap-4 md:grid-cols-[1.15fr_1fr] lg:col-start-1 lg:row-start-2 lg:grid-cols-1 xl:grid-cols-[1.15fr_1fr]">
          <Reveal delay={150} className="h-full">
            <TechStackPanel />
          </Reveal>

          <Reveal delay={250} className="h-full">
            <EducationPanel />
          </Reveal>
        </div>
      </div>

      {isLg && lanyardSeen && (
        <div
          className={`pointer-events-none absolute inset-0 z-10 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            lanyardShown ? "opacity-100" : "opacity-0"
          }`}
          style={{ transitionDelay: lanyardShown ? "200ms" : "0ms" }}
        >
          <Suspense fallback={null}>
            <Lanyard
              {...lanyardProps}
              anchor={anchor}
              trackWindow
              className="h-full w-full"
            />
          </Suspense>
        </div>
      )}
    </section>
  );
}

export default About;
