import { useEffect, useRef, useState } from "react";
import { Download, Menu, Moon, Rocket, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  // { label: "Experience", href: "#experience" }, // uncomment when you add it
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const RESUME_URL = "/resume/Zandro_Francis_Delgado_Resume.pdf";

// ---- Warp transition settings ----
const TRANSITION_MS = 2200; // total length of the warp animation
const SWITCH_AT = 0.58; // fraction of the animation where the theme flips (peak flash)
const SWITCH_MS = Math.round(TRANSITION_MS * SWITCH_AT);
const STAR_COUNT = 420; // streaks on screen during the warp

const DARK_STAR_COLORS = ["#edeafb", "#c4b8ff", "#8b7cf6"];
const LIGHT_STAR_COLORS = ["#5b4bdb", "#8b7cf6", "#2e2a4f"];

// Dark/light mode: toggles the "dark" class on <html> and remembers the choice.
// Also drives the warp-speed animation when switching.
// Clicks made while a warp is playing are remembered (not dropped), and one
// follow-up switch plays when the current warp ends.
function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark";
    return localStorage.getItem("theme") ?? "dark";
  });
  const [transition, setTransition] = useState(null); // null | "to-light" | "to-dark"

  const themeRef = useRef(theme); // always the latest theme, safe to read in timers
  const busy = useRef(false); // true while a warp is playing
  const queued = useRef(false); // odd number of clicks happened mid-warp
  const timers = useRef([]);

  useEffect(() => {
    themeRef.current = theme;
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Clear pending timers if the component unmounts mid-animation
  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const startSwitch = () => {
    const next = themeRef.current === "dark" ? "light" : "dark";
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Skip the animation for people who prefer reduced motion
    if (reduceMotion) {
      themeRef.current = next;
      setTheme(next);
      return;
    }

    busy.current = true;
    setTransition(next === "light" ? "to-light" : "to-dark");

    timers.current.push(
      // Flip the theme while the screen is covered by the flash
      setTimeout(() => {
        themeRef.current = next;
        setTheme(next);
      }, SWITCH_MS),

      // Warp finished: if clicks were made meanwhile, play the follow-up switch
      setTimeout(() => {
        busy.current = false;
        setTransition(null);
        if (queued.current) {
          queued.current = false;
          startSwitch();
        }
      }, TRANSITION_MS),
    );
  };

  const toggleTheme = () => {
    if (busy.current) {
      // Remember the click. Two extra clicks cancel each other out.
      queued.current = !queued.current;
      return;
    }
    startSwitch();
  };

  return { theme, toggleTheme, transition };
}

// Full-screen canvas: stars stretch into streaks and fly out from the center
// (warp speed), a flash hides the theme swap, then the speed drops again.
function WarpTransition({ type }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!type) return;

    const toLight = type === "to-light";
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let raf = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    // A star lives in 3D: x/y spread around the center, z is distance (1 = far, 0 = at us)
    const spawn = (z) => ({
      x: (Math.random() * 2 - 1) * 1.3,
      y: (Math.random() * 2 - 1) * 1.3,
      z,
      color: Math.floor(Math.random() * 3),
    });
    const stars = Array.from({ length: STAR_COUNT }, () =>
      spawn(0.05 + Math.random() * 0.95),
    );

    const start = performance.now();
    let last = start;

    const frame = (now) => {
      const p = Math.min((now - start) / TRANSITION_MS, 1);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      // Speed ramps up to warp, then slows down after the flash
      const speed =
        p < SWITCH_AT
          ? Math.pow(p / SWITCH_AT, 2.4)
          : Math.pow(Math.max(0, 1 - (p - SWITCH_AT) / (1 - SWITCH_AT)), 1.6);

      // Whole effect fades in at the start and out at the end
      const fade =
        p < 0.15 ? p / 0.15 : p > 0.7 ? Math.max(0, 1 - (p - 0.7) / 0.3) : 1;

      // Bright flash right when the theme flips
      const flash = Math.exp(-Math.pow((p - SWITCH_AT) / 0.05, 2));

      // After the flip into light mode, the "space" becomes mist-colored
      const lightScene = toLight && p >= SWITCH_AT;
      const colors = lightScene ? LIGHT_STAR_COLORS : DARK_STAR_COLORS;

      ctx.clearRect(0, 0, w, h);

      // Background
      ctx.globalAlpha = fade;
      ctx.fillStyle = lightScene ? "#edeafb" : "#0a0a0f";
      ctx.fillRect(0, 0, w, h);

      // Star streaks
      const k = Math.max(w, h) * 0.45;
      const cx = w / 2;
      const cy = h / 2;
      const zSpeed = 0.12 + speed * 3.4; // how fast stars rush toward us
      const streak = 0.02 + speed * 0.3; // how long the trails are

      ctx.lineCap = "round";
      for (const s of stars) {
        s.z -= zSpeed * dt;

        const z1 = Math.max(s.z, 0.02);
        const z0 = z1 + streak;
        const x1 = cx + (s.x / z1) * k;
        const y1 = cy + (s.y / z1) * k;
        const x0 = cx + (s.x / z0) * k;
        const y0 = cy + (s.y / z0) * k;

        const offScreen = x1 < -60 || x1 > w + 60 || y1 < -60 || y1 > h + 60;
        if (s.z < 0.04 || offScreen) {
          Object.assign(s, spawn(1));
          continue;
        }

        ctx.strokeStyle = colors[s.color];
        ctx.globalAlpha = fade * Math.min(1, (1 - s.z) * 1.6 + 0.2);
        ctx.lineWidth = 0.6 + (1 - s.z) * 2.2;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      }

      // Flash
      if (flash > 0.01) {
        ctx.globalAlpha = fade * flash;
        ctx.fillStyle = toLight ? "#edeafb" : "#8b7cf6";
        ctx.fillRect(0, 0, w, h);
      }

      ctx.globalAlpha = 1;
      if (p < 1) raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [type]);

  if (!type) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] h-full w-full"
    />
  );
}

function Navbar() {
  const { theme, toggleTheme, transition } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  // Switch to the "floating" look once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the link of the section currently on screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    links.forEach(({ href }) => {
      const el = document.getElementById(href.slice(1));
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const ThemeIcon = theme === "dark" ? Sun : Moon;

  return (
    <>
      <WarpTransition type={transition} />

      {/* The header is just a transparent, click-through wrapper that positions the pill */}
      <header
        className={`pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 transition-all duration-300 sm:px-4 ${
          scrolled ? "pt-3" : "pt-5"
        }`}
      >
        <nav
          className={`pointer-events-auto flex h-14 w-full items-center justify-between rounded-full border py-2 pr-2 pl-3 backdrop-blur-xl transition-all duration-300 ring-1 ring-inset ring-white/5 sm:pl-4 ${
            scrolled
              ? "max-w-4xl border-border bg-background/60 shadow-xl shadow-black/25"
              : "max-w-6xl border-border/50 bg-background/30 shadow-none"
          }`}
        >
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-2.5 font-semibold tracking-tight"
          >
            <span className="grid size-9 place-items-center rounded-full bg-primary/20 ring-1 ring-primary/40">
              <Rocket className="size-4 text-accent" />
            </span>
            <span className="hidden sm:inline">Zandro Delgado</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 md:flex">
            {links.map(({ label, href }) => {
              const isActive = active === href.slice(1);
              return (
                <li key={href}>
                  <a
                    href={href}
                    className={`rounded-full px-3.5 py-1.5 text-sm transition-colors hover:text-foreground ${
                      isActive
                        ? "bg-accent/15 text-accent"
                        : "text-muted-foreground"
                    }`}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right side actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="rounded-full bg-secondary/60 hover:bg-secondary"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              <ThemeIcon className="size-[18px]" />
            </Button>

            <Button asChild className="hidden rounded-full px-5 sm:inline-flex">
              <a href={RESUME_URL} download>
                <Download className="size-4" />
                Resume
              </a>
            </Button>

            {/* Mobile menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full bg-secondary/60 hover:bg-secondary md:hidden"
                  aria-label="Open menu"
                >
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <SheetHeader>
                  <SheetTitle>Menu</SheetTitle>
                  <SheetDescription className="sr-only">
                    Navigate to a section of the portfolio
                  </SheetDescription>
                </SheetHeader>

                <ul className="flex flex-col gap-1 px-4">
                  {links.map(({ label, href }) => (
                    <li key={href}>
                      <SheetClose asChild>
                        <a
                          href={href}
                          className="block rounded-full px-4 py-2 text-base text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                        >
                          {label}
                        </a>
                      </SheetClose>
                    </li>
                  ))}
                </ul>

                <div className="px-4 pt-4">
                  <Button asChild className="w-full rounded-full">
                    <a href={RESUME_URL} download>
                      <Download className="size-4" />
                      Download Resume
                    </a>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </header>
    </>
  );
}

export default Navbar;
