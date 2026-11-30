import { useEffect, useRef, useState } from "react";
import { Download, MapPin, Terminal } from "lucide-react";

import SmoothCursor from "@/components/ui/SmoothCursor";
import DotGrid from "@/components/ui/DotGrid";
import SpecularButton from "@/components/ui/SpecularButton";
import TechText from "@/components/ui/TechText";
import profilePicture from "@/assets/profile_picture_raw.jpg";

const NAME = "Zandro Delgado";
const RESUME_URL = "/resume/Zandro_Francis_Delgado_Resume.pdf";

const roles = [
  "Full-Stack Developer",
  "Backend & REST API Design",
  "Database Design & Management",
];

const techStack = [
  "React",
  "Django REST",
  "PostgreSQL",
  "Supabase",
  "Tailwind CSS",
];

// Corner brackets that draw in around the photo (and open up on hover)
const brackets = [
  "-top-3 -left-3 border-t-2 border-l-2",
  "-top-3 -right-3 border-t-2 border-r-2",
  "-bottom-3 -left-3 border-b-2 border-l-2",
  "-bottom-3 -right-3 border-b-2 border-r-2",
];

// Shared look for the two hero buttons (React Bits Specular Button)
const specularProps = {
  as: "a",
  size: "md",
  radius: 0, // square corners
  textColor: "var(--foreground)", // readable in light and dark mode
  tint: "var(--foreground)",
  tintOpacity: 0.05,
  lineColor: "#8b7cf6", // must be a real color, not var(...)
  baseColor: "#5b4bdb",
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Types a word letter by letter, pauses, deletes it, then moves to the next one.
function useTypewriter(words) {
  const reduceMotion = prefersReducedMotion();
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;

    const word = words[index % words.length];
    let delay = deleting ? 35 : 75;
    let step;

    if (!deleting && text === word) {
      delay = 1800;
      step = () => setDeleting(true);
    } else if (deleting && text === "") {
      delay = 350;
      step = () => {
        setDeleting(false);
        setIndex((i) => i + 1);
      };
    } else {
      step = () =>
        setText(
          deleting
            ? word.slice(0, text.length - 1)
            : word.slice(0, text.length + 1),
        );
    }

    const id = setTimeout(step, delay);
    return () => clearTimeout(id);
  }, [text, deleting, index, reduceMotion, words]);

  return reduceMotion ? words[0] : text;
}

// Photo spotlight: tells the CSS where the mouse is inside the photo (--mx / --my)
const moveSpotlight = (e) => {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
};
const resetSpotlight = (e) => {
  e.currentTarget.style.setProperty("--mx", "-999px");
  e.currentTarget.style.setProperty("--my", "-999px");
};

function Hero() {
  const role = useTypewriter(roles);
  // The name is centered on small screens and left-aligned on large ones
  const [wide] = useState(
    () => window.matchMedia("(min-width: 1024px)").matches,
  );
  const sectionRef = useRef(null);

  // Scroll animation: sets --p (0 at the top, 1 once you've scrolled past the hero).
  // The CSS (.hero-scroll-text / .hero-scroll-photo) reads it, so the hero
  // splits apart and fades as you scroll down, and comes back as you scroll up.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const p = Math.min(
        Math.max(window.scrollY / ((el.offsetHeight || 1) * 0.8), 0),
        1,
      );
      el.style.setProperty("--p", p.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-svh scroll-mt-24 items-center overflow-hidden px-4 pt-28 pb-20 sm:px-6"
    >
      {/* Smooth triangle cursor (renders into document.body) */}
      <SmoothCursor />

      {/* Dots that react to the cursor */}
      <DotGrid className="pointer-events-none absolute inset-0 h-full w-full" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-12">
        {/* ---------- Left: name and intro ---------- */}
        <div className="hero-scroll-text flex flex-col items-center text-center lg:items-start lg:text-left">
          <p
            className="reveal inline-flex items-center gap-2 border border-border bg-background/40 px-3.5 py-1.5 font-mono text-xs text-muted-foreground backdrop-blur-sm"
            style={{ "--d": "0.05s" }}
          >
            <MapPin className="size-3" />
            Cebu City, Philippines
          </p>

          {/* Name drawn by React Bits TechText: hover, click or drag the letters.
              The height of the h1 gives the canvas room for its labels. */}
          <h1
            className="reveal mt-2 h-32 w-full max-w-[30rem] lg:-ml-6"
            style={{ "--d": "0.2s" }}
          >
            <TechText
              text={NAME}
              fontFamily='"Space Grotesk Variable"'
              fontWeight="italic 700"
              fontSize={64}
              letterSpacing={-0.03}
              color="currentColor"
              accentColor="#8b7cf6"
              align={wide ? "left" : "center"}
              reach={90}
              specks={8}
              className="text-foreground"
            />
          </h1>

          {/* Bar that grows under the name */}
          <span
            aria-hidden="true"
            className="rule-grow block h-[3px] w-28 bg-foreground"
          />

          <p
            className="reveal mt-6 flex min-h-8 items-center font-mono text-lg text-foreground sm:text-xl"
            style={{ "--d": "0.5s" }}
            aria-label={roles.join(", ")}
          >
            <span aria-hidden="true">{role}</span>
            <span
              aria-hidden="true"
              className="type-cursor ml-1 inline-block h-5 w-2 bg-foreground"
            />
          </p>

          <p
            className="reveal mx-auto mt-6 max-w-xl text-base text-muted-foreground sm:text-lg lg:mx-0"
            style={{ "--d": "0.6s" }}
          >
            I design and build full-stack web apps, from Django REST APIs and
            Supabase databases to responsive React interfaces, and ship them
            live on Vercel and Render.
          </p>

          <ul className="mt-6 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
            {techStack.map((tech, i) => (
              <li
                key={tech}
                className="reveal border border-border bg-secondary/50 px-3 py-1 font-mono text-xs text-secondary-foreground backdrop-blur-sm transition-colors duration-300 hover:border-hover-2 hover:bg-hover-1/25"
                style={{ "--d": `${0.7 + i * 0.08}s` }}
              >
                {tech}
              </li>
            ))}
          </ul>

          <div
            className="reveal mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            style={{ "--d": "1.1s" }}
          >
            <SpecularButton {...specularProps} href="#projects">
              View projects
            </SpecularButton>
            <SpecularButton {...specularProps} href={RESUME_URL} download>
              <Download className="size-4" />
              Download resume
            </SpecularButton>
          </div>
        </div>

        {/* ---------- Right: photo card ---------- */}
        <div
          className="reveal relative order-first flex items-center justify-center lg:order-last"
          style={{ "--d": "0.35s" }}
        >
          <div className="hero-scroll-photo flex w-full justify-center">
            <div className="group float-slow relative w-full max-w-[19rem] sm:max-w-[26rem] lg:max-w-[30rem]">
              {/* Gradient glow: only appears on hover */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 bg-linear-to-br from-foreground/25 via-foreground/10 to-transparent opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100"
              />

              {/* Corner brackets */}
              {brackets.map((pos, i) => (
                <span
                  key={pos}
                  aria-hidden="true"
                  className={`bracket pointer-events-none absolute z-20 size-7 border-foreground/80 transition-all duration-500 group-hover:size-10 group-hover:border-foreground ${pos}`}
                  style={{ "--d": `${0.9 + i * 0.1}s` }}
                />
              ))}

              <div className="relative border border-border bg-card/70 p-2 shadow-2xl shadow-black/40 backdrop-blur-md transition-colors duration-500 group-hover:border-foreground/60">
                <div className="flex items-center gap-1.5 px-3 py-2.5">
                  <span className="size-2.5 bg-foreground/30" />
                  <span className="size-2.5 bg-foreground/30" />
                  <span className="size-2.5 bg-foreground/30" />
                  <Terminal className="ml-auto size-3.5 text-muted-foreground" />
                </div>

                <div
                  className="relative isolate overflow-hidden border border-border"
                  onPointerMove={moveSpotlight}
                  onPointerLeave={resetSpotlight}
                >
                  {/* Normal color photo */}
                  <img
                    src={profilePicture}
                    alt="Portrait of Zandro Delgado"
                    className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* On hover the photo turns black and white EXCEPT in a circle
                    around the cursor, which stays in normal color (see .photo-gray) */}
                  <div
                    aria-hidden="true"
                    className="photo-gray pointer-events-none absolute inset-0"
                  >
                    <img
                      src={profilePicture}
                      alt=""
                      className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-background/95 via-background/60 to-transparent p-4 pt-16">
                    <p className="font-heading text-lg font-semibold">
                      Zandro Francis J. Delgado
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                      <MapPin className="size-3" />
                      Cebu City, Philippines
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
