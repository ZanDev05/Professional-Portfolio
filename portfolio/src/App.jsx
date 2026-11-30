import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// Shooting stars only show in dark mode and streak horizontally (see index.css).
// Tweak top/left (position), delay, and duration (how often) to taste.
const shootingStars = [
  { top: "8%", left: "92%", delay: "1s", duration: "9s" },
  { top: "22%", left: "100%", delay: "5s", duration: "13s" },
  { top: "4%", left: "78%", delay: "9s", duration: "17s" },
];

// Space background: nebula glow and drifting, twinkling stars.
// The "camera" only pans left and right.
function SpaceBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="space-nebula" />

      <div className="space-sky">
        <div className="star-layer stars-dim" />
        <div className="star-layer stars-twinkle-a" />
        <div className="star-layer stars-twinkle-b" />
        <div className="star-layer stars-bright" />

        {shootingStars.map(({ top, left, delay, duration }) => (
          <span
            key={`${top}-${left}`}
            className="shooting-star"
            style={{
              top,
              left,
              animationDelay: delay,
              animationDuration: duration,
            }}
          />
        ))}
      </div>
    </div>
  );
}

// Temporary stand-in for sections you haven't built yet.
// Replace each one with its real component (About, Skills, Projects, ...).
function PlaceholderSection({ id, title }) {
  return (
    <section
      id={id}
      className="mx-auto flex min-h-[60vh] max-w-6xl scroll-mt-24 flex-col justify-center px-4 py-20 sm:px-6"
    >
      <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
      <p className="mt-3 text-muted-foreground">Coming soon.</p>
    </section>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-svh scroll-mt-24 items-center justify-center overflow-hidden px-4 pt-16"
    >
      {/* Decorative orbit rings */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="absolute size-[28rem] animate-[spin_60s_linear_infinite] rounded-full border border-border sm:size-[40rem]">
          <span className="absolute -top-1.5 left-1/2 size-3 rounded-full bg-accent shadow-[0_0_16px_var(--accent)]" />
        </div>
        <div className="absolute size-[18rem] animate-[spin_40s_linear_infinite_reverse] rounded-full border border-border/60 sm:size-[26rem]">
          <span className="absolute -bottom-1 left-1/2 size-2 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]" />
        </div>
      </div>

      <div className="relative z-10 max-w-3xl text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-accent">
          BSIT Student | Full-Stack Developer
        </p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          Hi, I&apos;m Zandro Delgado
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
          I build full-stack web apps with React, Django, and Supabase, from
          clean REST APIs to responsive interfaces.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <a href="#projects">View Projects</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#contact">Contact Me</a>
          </Button>
        </div>
      </div>
    </section>
  );
}

function App() {
  return (
    <div className="relative min-h-svh">
      <SpaceBackground />

      <Navbar />

      <main>
        <Hero />
        <PlaceholderSection id="about" title="About" />
        <PlaceholderSection id="skills" title="Skills" />
        <PlaceholderSection id="projects" title="Projects" />
        <PlaceholderSection id="education" title="Education" />
        <PlaceholderSection id="contact" title="Contact" />
      </main>

      <Footer />
    </div>
  );
}

export default App;
