import { useEffect, useRef, useState } from "react";
import { Download, Menu, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "@/components/ui/Logo";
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
const TRANSITION_MS = 2200;
const SWITCH_AT = 0.58;
const SWITCH_MS = Math.round(TRANSITION_MS * SWITCH_AT);
const STAR_COUNT = 420;

// Neutral colors (no indigo/violet in the theme itself)
const DARK_STAR_COLORS = ["#edeafb", "#9c97c4", "#ffffff"];
const LIGHT_STAR_COLORS = ["#1c1b2e", "#2e2a4f", "#12121c"];

function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark";
    return localStorage.getItem("theme") ?? "dark";
  });
  const [transition, setTransition] = useState(null);

  const themeRef = useRef(theme);
  const busy = useRef(false);
  const queued = useRef(false);
  const idRef = useRef(0);
  const timers = useRef([]);

  useEffect(() => {
    themeRef.current = theme;
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const pending = timers.current;
    return () => {
      pending.forEach(clearTimeout);
      pending.length = 0;
      busy.current = false;
      queued.current = false;
    };
  }, []);

  const startSwitch = () => {
    const next = themeRef.current === "dark" ? "light" : "dark";
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      themeRef.current = next;
      setTheme(next);
      return;
    }

    busy.current = true;
    idRef.current += 1;
    setTransition({
      type: next === "light" ? "to-light" : "to-dark",
      id: idRef.current,
    });

    timers.current.push(
      setTimeout(() => {
        themeRef.current = next;
        setTheme(next);
      }, SWITCH_MS),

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
      queued.current = !queued.current;
      return;
    }
    startSwitch();
  };

  return { theme, toggleTheme, transition };
}

function WarpTransition({ type }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const toLight = type === "to-light";
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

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

    const spawn = (z) => ({
      x: (Math.random() * 2 - 1) * 1.3,
      y: (Math.random() * 2 - 1) * 1.3,
      z,
      color: Math.floor(Math.random() * 3),
    });
    const stars = Array.from({ length: STAR_COUNT }, () =>
      spawn(0.05 + Math.random() * 0.95),
    );

    let start = null;
    let last = null;

    const frame = (now) => {
      if (start === null) {
        start = now;
        last = now;
      }

      const p = Math.min(Math.max((now - start) / TRANSITION_MS, 0), 1);
      const dt = Math.min(Math.max((now - last) / 1000, 0), 0.05);
      last = now;

      const speed =
        p < SWITCH_AT
          ? Math.pow(p / SWITCH_AT, 2.4)
          : Math.pow(Math.max(0, 1 - (p - SWITCH_AT) / (1 - SWITCH_AT)), 1.6);

      const fade =
        p < 0.15 ? p / 0.15 : p > 0.7 ? Math.max(0, 1 - (p - 0.7) / 0.3) : 1;

      const flash = Math.exp(-Math.pow((p - SWITCH_AT) / 0.05, 2));

      const lightScene = toLight && p >= SWITCH_AT;
      const colors = lightScene ? LIGHT_STAR_COLORS : DARK_STAR_COLORS;

      ctx.clearRect(0, 0, w, h);

      ctx.globalAlpha = fade;
      ctx.fillStyle = lightScene ? "#edeafb" : "#0a0a0f";
      ctx.fillRect(0, 0, w, h);

      const k = Math.max(w, h) * 0.45;
      const cx = w / 2;
      const cy = h / 2;
      const zSpeed = 0.12 + speed * 3.4;
      const streak = 0.02 + speed * 0.3;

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
        if (!Number.isFinite(s.z) || s.z < 0.04 || offScreen) {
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

      if (flash > 0.01) {
        ctx.globalAlpha = fade * flash;
        ctx.fillStyle = "#edeafb";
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
      {transition && (
        <WarpTransition key={transition.id} type={transition.type} />
      )}

      <header
        className={`pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 transition-all duration-300 sm:px-4 ${
          scrolled ? "pt-3" : "pt-5"
        }`}
      >
        {/* Square-cornered bar, a little taller than before (h-16) */}
        <nav
          className={`pointer-events-auto flex h-16 w-full items-center justify-between border py-2 pr-3 pl-4 backdrop-blur-xl transition-all duration-300 sm:pl-5 ${
            scrolled
              ? "max-w-5xl border-border bg-background/75 shadow-2xl shadow-black/40"
              : "max-w-7xl border-border/60 bg-background/40 shadow-none"
          }`}
        >
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-3 text-lg font-bold tracking-tight"
          >
            <Logo className="size-10" />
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
                    className={`relative block px-4 py-2 text-[0.95rem] font-medium transition-colors after:absolute after:inset-x-4 after:bottom-0 after:h-0.5 after:origin-left after:bg-linear-to-r after:from-hover-1 after:via-hover-2 after:to-hover-3 after:transition-transform after:duration-300 hover:text-foreground hover:after:scale-x-100 ${
                      isActive
                        ? "text-foreground after:scale-x-100"
                        : "text-muted-foreground after:scale-x-0"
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
              variant="outline"
              size="icon-lg"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              <ThemeIcon className="size-[18px]" />
            </Button>

            {/* Desktop resume button (only ONE; the mobile one lives in the menu) */}
            <Button
              size="lg"
              className="hidden sm:inline-flex"
              nativeButton={false}
              render={<a href={RESUME_URL} download />}
            >
              <Download />
              Resume
            </Button>

            {/* Mobile menu: the trigger is the hamburger, not a resume button */}
            <Sheet>
              <SheetTrigger
                aria-label="Open menu"
                className="inline-flex size-12 cursor-pointer items-center justify-center border border-border bg-background/40 text-foreground transition-colors hover:border-hover-2 hover:bg-foreground/10 md:hidden"
              >
                <Menu className="size-5" />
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
                      <SheetClose
                        nativeButton={false}
                        render={
                          <a
                            href={href}
                            className="block px-4 py-2 text-base text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground"
                          />
                        }
                      >
                        {label}
                      </SheetClose>
                    </li>
                  ))}
                </ul>

                <div className="px-4 pt-4">
                  <Button
                    size="lg"
                    className="w-full"
                    nativeButton={false}
                    render={<a href={RESUME_URL} download />}
                  >
                    <Download />
                    Download Resume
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
