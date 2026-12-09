import { useEffect, useRef, useState } from "react";
import { Download, GraduationCap, Mail, MapPin, Terminal } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { Link } from "react-router-dom";

import DotGrid from "@/components/ui/DotGrid";
import SpecularButton from "@/components/ui/SpecularButton";
import TechText from "@/components/ui/TechText";
import profilePicture from "@/assets/profile_picture_raw.jpg";

const NAME = "Zandro Delgado";
const EMAIL = "zandrodelgado33@gmail.com";
const RESUME_URL = "/resume/Zandro_Francis_Delgado_Resume.pdf";

const contacts = [
  { label: "Email", href: `mailto:${EMAIL}`, icon: Mail, external: false },
  {
    label: "GitHub",
    href: "https://github.com/ZanDev05",
    icon: FaGithub,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/zandro-francis-delgado-519b372a2/",
    icon: FaLinkedinIn,
    external: true,
  },
];

const areas = [
  "Full-Stack Web Application Development",
  "Backend Development & REST API Design",
  "Database Design & Management",
  "Responsive Web UI Development",
  "Git & GitHub Version Control",
];

const brackets = [
  "-top-3 -left-3 border-t-2 border-l-2",
  "-top-3 -right-3 border-t-2 border-r-2",
  "-bottom-3 -left-3 border-b-2 border-l-2",
  "-bottom-3 -right-3 border-b-2 border-r-2",
];

const specularProps = {
  as: "a",
  size: "sm",
  radius: 0,
  textColor: "var(--foreground)",
  tint: "var(--foreground)",
  tintOpacity: 0.05,
  lineColor: "#8b7cf6",
  baseColor: "#5b4bdb",
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
  useEffect(() => {
    document.title = "Home | Zandro Delgado";
  }, []);
  const [wide] = useState(
    () => window.matchMedia("(min-width: 1024px)").matches,
  );
  const sectionRef = useRef(null);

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
      className="relative flex min-h-svh scroll-mt-24 items-center overflow-hidden px-4 pt-24 pb-16 sm:px-6"
    >
      <DotGrid className="pointer-events-none absolute inset-0 h-full w-full" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-10">
        <div className="hero-scroll-text flex flex-col items-center text-center lg:items-start lg:text-left">
          {/* Location + availability */}
          <div
            className="reveal flex flex-wrap items-center justify-center gap-2 lg:justify-start"
            style={{ "--d": "0.05s" }}
          >
            <p className="inline-flex items-center gap-1.5 border border-border bg-background/40 px-3 py-1 font-mono text-[11px] text-foreground/80 backdrop-blur-sm">
              <MapPin className="size-2.5" />
              Cebu City, Philippines
            </p>
            <p className="inline-flex items-center gap-1.5 border border-emerald-600/40 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-700 backdrop-blur-sm dark:border-emerald-400/40 dark:bg-emerald-400/10 dark:text-emerald-300">
              <span className="relative flex size-1.5">
                <span
                  aria-hidden="true"
                  className="absolute inline-flex size-full bg-emerald-500 opacity-75 motion-safe:animate-ping dark:bg-emerald-400"
                />
                <span className="relative inline-flex size-1.5 bg-emerald-500 dark:bg-emerald-400" />
              </span>
              Open to internships
            </p>
          </div>

          <h1
            className="reveal mt-2 h-28 w-full max-w-[26rem] lg:-ml-5"
            style={{ "--d": "0.2s" }}
          >
            <TechText
              text={NAME}
              fontFamily='"Space Grotesk Variable"'
              fontWeight="italic 700"
              fontSize={56}
              letterSpacing={-0.03}
              color="currentColor"
              accentColor="#8b7cf6"
              align={wide ? "left" : "center"}
              reach={80}
              specks={8}
              className="text-foreground"
            />
          </h1>

          <span
            aria-hidden="true"
            className="rule-grow block h-[3px] w-24 bg-foreground"
          />

          <p
            className="reveal mx-auto mt-5 max-w-lg text-sm text-foreground/85 sm:text-base lg:mx-0"
            style={{ "--d": "0.6s" }}
          >
            BSIT student who builds full-stack web apps end to end: PostgreSQL
            database design, REST APIs with Django, and responsive React
            interfaces. Looking for an internship where I can apply my skills
            and learn from experienced professionals.
          </p>

          {/* Areas of expertise */}
          <p
            className="reveal mt-6 font-mono text-[11px] font-semibold tracking-widest text-foreground/70 uppercase"
            style={{ "--d": "0.65s" }}
          >
            Areas of Expertise
          </p>
          <ul className="mt-2.5 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
            {areas.map((area, i) => (
              <li
                key={area}
                className="reveal border border-[#6d5ce8]/50 bg-[#8b7cf6]/15 px-3.5 py-1 font-mono text-xs font-medium text-[#4b3bc4] backdrop-blur-sm transition-colors duration-300 hover:border-[#6d5ce8] hover:bg-[#8b7cf6]/30 dark:border-[#8b7cf6]/50 dark:text-[#d6d0ff] dark:hover:border-[#8b7cf6]"
                style={{ "--d": `${0.7 + i * 0.08}s` }}
              >
                {area}
              </li>
            ))}
          </ul>

          <div
            className="reveal mt-7 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start"
            style={{ "--d": "1.1s" }}
          >
            <SpecularButton {...specularProps} as={Link} to="/projects">
              View projects
            </SpecularButton>
            <SpecularButton {...specularProps} href={RESUME_URL} download>
              <Download className="size-3.5" />
              Download resume
            </SpecularButton>
            <SpecularButton {...specularProps} as={Link} to="/contact">
              Get in touch
            </SpecularButton>
          </div>

          <ul
            className="reveal mt-4 flex items-center justify-center gap-2.5 lg:justify-start"
            style={{ "--d": "1.25s" }}
          >
            {contacts.map(({ label, href, icon: Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  title={label}
                  {...(external
                    ? { target: "_blank", rel: "noreferrer noopener" }
                    : {})}
                  className="btn-outline inline-flex size-10 items-center justify-center border bg-background/40 backdrop-blur-sm"
                >
                  <Icon className="size-4.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="reveal relative order-first flex items-center justify-center lg:order-last"
          style={{ "--d": "0.35s" }}
        >
          <div className="hero-scroll-photo flex w-full justify-center">
            <div className="group float-slow relative w-full max-w-[16rem] sm:max-w-[22rem] lg:max-w-[26rem]">
              <div
                aria-hidden="true"
                className="absolute -inset-4 bg-linear-to-br from-foreground/25 via-foreground/10 to-transparent opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100"
              />

              {brackets.map((pos, i) => (
                <span
                  key={pos}
                  aria-hidden="true"
                  className={`bracket pointer-events-none absolute z-20 size-6 border-foreground/80 transition-all duration-500 group-hover:size-8 group-hover:border-foreground ${pos}`}
                  style={{ "--d": `${0.9 + i * 0.1}s` }}
                />
              ))}

              <div className="relative border border-border bg-card/70 p-2 shadow-2xl shadow-black/15 backdrop-blur-md transition-colors duration-500 group-hover:border-foreground/60 dark:shadow-black/40">
                <div className="flex items-center gap-1.5 px-2.5 py-2">
                  <span className="size-2 bg-foreground/30" />
                  <span className="size-2 bg-foreground/30" />
                  <span className="size-2 bg-foreground/30" />
                  <Terminal className="ml-auto size-3 text-muted-foreground" />
                </div>

                <div
                  className="relative isolate overflow-hidden border border-border"
                  onPointerMove={moveSpotlight}
                  onPointerLeave={resetSpotlight}
                >
                  <img
                    src={profilePicture}
                    alt="Portrait of Zandro Delgado"
                    className="aspect-[4/5] w-full object-cover object-top brightness-95 transition-transform duration-700 group-hover:scale-105"
                  />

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

                  {/* Blends the studio backdrop into the current theme */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_60%_at_50%_42%,transparent_45%,var(--background)_100%)] opacity-90"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#5b4bdb]/15 mix-blend-multiply"
                  />

                  <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-background/95 via-background/60 to-transparent p-3.5 pt-14">
                    <p className="font-heading text-base font-semibold">
                      Zandro Francis J. Delgado
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 font-mono text-[11px] text-foreground/80">
                      <GraduationCap className="size-3" />
                      BSIT Student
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
