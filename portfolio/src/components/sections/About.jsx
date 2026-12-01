import { lazy, Suspense, useEffect, useRef, useState } from "react";

import GradientText from "@/components/ui/GradientText";
import CurvedLoop from "@/components/ui/CurvedLoop";
import profilePicture from "@/assets/profile_picture_raw.jpg";
import Logo from "@/assets/favicon.svg";

const Lanyard = lazy(() => import("@/components/ui/Lanyard"));

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const MOTION =
  "transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

const HIDDEN = {
  up: { below: "translate-y-10", above: "-translate-y-10" },
  left: { below: "-translate-x-12", above: "-translate-x-12" },
  right: { below: "translate-x-12", above: "translate-x-12" },
};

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

function Highlight({ delay = 0, children }) {
  const { ref, state } = useReveal();
  const shown = state === "visible";

  return (
    <div ref={ref} className="relative pl-4">
      <span
        aria-hidden="true"
        className={`absolute top-0 left-0 h-full w-[3px] origin-top bg-foreground ${MOTION} ${
          shown ? "scale-y-100" : "scale-y-0"
        }`}
        style={{ transitionDelay: shown ? `${delay}ms` : "0ms" }}
      />
      <div
        className={`${MOTION} ${
          shown ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0"
        }`}
        style={{ transitionDelay: shown ? `${delay + 200}ms` : "0ms" }}
      >
        {children}
      </div>
    </div>
  );
}

function LoopDivider() {
  return (
    <div className="relative z-0 overflow-x-clip py-4 text-foreground [&_.curved-loop-jacket]:min-h-0!">
      {/* First Curved Loop */}
      <div className="flex aspect-[1440/80] w-full items-center overflow-hidden">
        <div className="w-full shrink-0">
          <CurvedLoop
            marqueeText="Full-Stack Developer"
            direction="right"
            shape="wave"
            curveAmount={60}
            speed={1.5}
            fontSize={30}
            fontWeight={700}
            letterSpacing={-0.5}
            separator="✦"
            separatorColor="#8b7cf6"
            edgeFade={0.25}
            scrollBoost={1}
            className="font-heading"
          />
        </div>
      </div>

      {/* Second Curved Loop */}
      <div className="mt-2 flex aspect-[1440/80] w-full items-center overflow-hidden">
        <div className="w-full shrink-0">
          <CurvedLoop
            marqueeText="Backend & REST API Design"
            direction="left"
            shape="wave"
            curveAmount={-60}
            speed={1.5}
            fontSize={30}
            fontWeight={700}
            letterSpacing={-0.5}
            outline
            separator="✦"
            separatorColor="#8b7cf6"
            edgeFade={0.25}
            scrollBoost={1}
            className="font-heading"
          />
        </div>
      </div>
    </div>
  );
}

function About() {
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
    <>
      <LoopDivider />

      <section
        ref={sectionRef}
        id="about"
        className="relative flex min-h-svh scroll-mt-0 items-center overflow-x-clip px-4 pt-28 pb-20 sm:px-6"
      >
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Left: content */}
          <div>
            <Reveal>
              <GradientText className="text-4xl font-bold tracking-tight sm:text-5xl">
                About
              </GradientText>
            </Reveal>
            <GrowRule delay={250} />

            <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-muted-foreground">
              <Reveal delay={100}>
                <p>
                  I’m a fourth-year{" "}
                  <strong className="font-semibold text-foreground">
                    Bachelor of Science in Information Technology
                  </strong>{" "}
                  student at Cebu Technological University – Main Campus,
                  interested in backend development, database management, and
                  full-stack application development.
                </p>
              </Reveal>

              <Reveal delay={150}>
                <p>
                  I have hands-on experience building academic and practical
                  software projects using Python, Django, Django REST Framework,
                  JavaScript, React.js, and PostgreSQL. My experience includes
                  developing backend APIs, designing database structures,
                  implementing application features, and working with web
                  application deployment.
                </p>
              </Reveal>

              <Highlight delay={100}>
                <p>
                  One of my current projects is{" "}
                  <strong className="font-semibold text-foreground">
                    HIVe: A Gamified HIV Education with AI-Driven Behavioral
                    Risk Assessment and Public Health Decision Support in the
                    Philippines
                  </strong>
                  .
                </p>
                <p className="mt-3">
                  This capstone project combines a React frontend, Django
                  backend, PostgreSQL through Supabase, and a Unity-based 3D
                  educational game. It also incorporates an Ordinal Logistic
                  Regression model to analyze aggregated player decision-making
                  patterns and classify behavioral risk levels. Through this
                  project, I’m gaining experience in application development,
                  data processing workflows, and integrating software components
                  into a larger system.
                </p>
              </Highlight>

              <Reveal>
                <p>
                  I enjoy learning through hands-on development, solving
                  technical problems, and building systems that address
                  practical needs. I’m also interested in API development,
                  database administration, and software quality assurance, and I
                  continue to strengthen my skills through project work.
                </p>
              </Reveal>

              <Reveal>
                <p>
                  I’m open to{" "}
                  <strong className="font-semibold text-foreground">
                    internship and OJT opportunities
                  </strong>
                  , as well as suitable entry-level IT and software development
                  roles, where I can contribute to a team, gain industry
                  experience, and continue developing as a software
                  professional.
                </p>
              </Reveal>
            </div>
          </div>

          <div ref={lanyard.ref} className="relative h-[520px] lg:h-[30rem]">
            {!isLg && lanyardSeen && (
              <div
                className={`absolute inset-y-0 -right-4 -left-4 sm:-right-6 sm:-left-6 ${MOTION} ${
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
        </div>

        {isLg && lanyardSeen && (
          <div
            className={`pointer-events-none absolute inset-0 z-10 ${MOTION} ${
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
    </>
  );
}

export default About;
