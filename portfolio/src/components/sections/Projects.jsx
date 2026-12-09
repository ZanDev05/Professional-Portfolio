import { useEffect, useRef, useState } from "react";
import {
  SiDjango,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSupabase,
  SiUnity,
  SiVercel,
  SiNetlify,
  SiRender,
  SiBlender,
  SiMysql,
  SiC,
  SiJava,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import {
  Check,
  ExternalLink,
  Globe,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import GradientText from "@/components/ui/GradientText";
import GhostFibers from "@/components/ui/GhostFibers";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const formatName = (path) =>
  path
    .split("/")
    .pop()
    .replace(/\.[^.]+$/, "")
    .replace(/^\d+[-_.\s]*/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

const loadShots = (modules, captions = {}) =>
  Object.entries(modules)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([path, src]) => {
      const file = path.split("/").pop();
      return { src, alt: captions[file] ?? formatName(path) };
    });

const hiveCaptions = {
  "01-landing.png": "Landing page with the HIVe game entry point",
  "02-community.png":
    "Community page with aggregated HIV cases within region 7",
  "03-playgame.png": "Gameplay page on where to get the game and play it",
  "04-knowledgehub.png":
    "Knowledge hub with educational resources and information about HIV",
  "05-login.png": "Login page for HIVe community users",
};

const safeSpaceCaptions = {
  "01-landing.png":
    "SafeSpace landing page with appointment scheduling and evaluation",
  "02-appointment.png": "Appointment scheduling page for students",
  "03-evaluation.png": "Evaluation page for students after their appointment",
  "04-login.png": "Login page for students",
};

const hiveImages = loadShots(
  import.meta.glob("/src/assets/projects/hive/*.{png,jpg,jpeg,webp}", {
    eager: true,
    import: "default",
  }),
  hiveCaptions,
);

const safeSpaceImages = loadShots(
  import.meta.glob("/src/assets/projects/safespace/*.{png,jpg,jpeg,webp}", {
    eager: true,
    import: "default",
  }),
  safeSpaceCaptions,
);

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useReveal(threshold = 0.2) {
  const ref = useRef(null);

  const [state, setState] = useState(() =>
    prefersReducedMotion() ? "visible" : "below",
  );

  useEffect(() => {
    const element = ref.current;

    if (!element || prefersReducedMotion()) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("visible");
        } else {
          setState(entry.boundingClientRect.top < 0 ? "above" : "below");
        }
      },
      {
        threshold,
        rootMargin: "0px 0px -10% 0px",
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold]);

  return { ref, state };
}

function Reveal({ from = "up", delay = 0, className = "", children }) {
  const { ref, state } = useReveal();
  const shown = state === "visible";

  const hiddenTransform =
    from === "left"
      ? "-translate-x-12"
      : from === "right"
        ? "translate-x-12"
        : state === "above"
          ? "-translate-y-10"
          : "translate-y-10";

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        shown
          ? "translate-x-0 translate-y-0 opacity-100"
          : `opacity-0 ${hiddenTransform}`
      } ${className}`}
      style={{
        transitionDelay: shown ? `${delay}ms` : "0ms",
      }}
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
      className={`mt-3 block h-[3px] w-14 origin-left bg-foreground transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        shown ? "scale-x-100" : "scale-x-0"
      }`}
      style={{
        transitionDelay: shown ? `${delay}ms` : "0ms",
      }}
    />
  );
}

const TECH = {
  react: { name: "React.js", icon: SiReact, light: "#0A8FB5", dark: "#61DAFB" },
  django: { name: "Django", icon: SiDjango, light: "#1F8A62", dark: "#44B78B" },
  supabase: {
    name: "Supabase",
    icon: SiSupabase,
    light: "#1F9D63",
    dark: "#3ECF8E",
  },
  postgresql: {
    name: "PostgreSQL",
    icon: SiPostgresql,
    light: "#2F5AC7",
    dark: "#6C8FEF",
  },
  unity: { name: "Unity", icon: SiUnity, light: "#1A1A1A", dark: "#FFFFFF" },
  blender: {
    name: "Blender",
    icon: SiBlender,
    light: "#D9650A",
    dark: "#F5792A",
  },
  vercel: { name: "Vercel", icon: SiVercel, light: "#000000", dark: "#FFFFFF" },
  netlify: {
    name: "Netlify",
    icon: SiNetlify,
    light: "#000000",
    dark: "#FFFFFF",
  },
  render: { name: "Render", icon: SiRender, light: "#1A1A1A", dark: "#FFFFFF" },
  python: { name: "Python", icon: SiPython, light: "#3776AB", dark: "#6BA6DB" },
  java: { name: "Java", icon: FaJava, light: "#C26E00", dark: "#F89820" },
  mysql: { name: "MySQL", icon: SiMysql, light: "#35688C", dark: "#5BA0D0" },
  c: { name: "C", icon: SiC, light: "#00599C", dark: "#659AD2" },
};

const projects = [
  {
    title: "HIVe",
    subtitle:
      "A gamified HIV education platform with AI-driven behavioral risk assessment and public health decision support in the Philippines",
    tag: "Capstone Project",
    date: "November 2026",
    url: "https://hivechainofchoices.app/",
    images: hiveImages,
    stack: [
      TECH.react,
      TECH.django,
      TECH.supabase,
      TECH.postgresql,
      TECH.unity,
      TECH.blender,
      TECH.vercel,
      TECH.render,
    ],
    description:
      "HIVe is a capstone project that combines a React frontend, a Django backend, PostgreSQL through Supabase, and a Unity-based 3D educational game. It uses an Ordinal Logistic Regression model to analyze aggregated player decision-making patterns and classify behavioral risk levels, supporting public health decision-making in the Philippines.",
    contributions: [
      "Implementing backend APIs, database structures, authentication, authorization, and data workflows.",
      "Organizing game sessions for players to take part in the HIV education game.",
      "Developing the game logic in Unity, including scenarios, player decisions, and progression.",
      "Creating 3D assets in Blender for use in the Unity game.",
    ],
  },
  {
    title: "SafeSpace",
    subtitle: "Digital assistant for the Guidance Evening Office",
    tag: "Academic Project",
    date: "December 2025",
    url: "https://safespaceguidance.netlify.app/",
    images: safeSpaceImages,
    stack: [TECH.django, TECH.react, TECH.supabase, TECH.netlify, TECH.render],
    description:
      "SafeSpace is a web-based digital assistant for the Guidance Evening Office that streamlines appointment scheduling and evaluation.",
    contributions: [
      "Developed the web application using Django, React.js, and Supabase.",
      "Implemented authentication, authorization, and database structures for secure data management.",
      "Deployed the frontend on Netlify and the backend on Render.",
    ],
  },
  {
    title: "GRAMARSYNC",
    subtitle: "L E Gramar inventory and expense tracking system",
    tag: "Academic Project",
    date: "June 2025",
    stack: [TECH.python, TECH.postgresql],
    features: [
      "Stock monitoring and inventory tracking",
      "Inventory forecasting for purchasing",
      "Cost allocation and expense tracking",
    ],
    description:
      "GRAMARSYNC is a Python application that digitizes inventory management and business records for L E Gramar, with inventory and expense tracking in one system.",
    contributions: [
      "Developed the Python application to digitize inventory management and business records.",
      "Implemented stock monitoring and inventory tracking.",
      "Developed inventory forecasting and cost allocation features to support purchasing decisions.",
    ],
  },
  {
    title: "Book Sale Inventory System",
    subtitle: "Inventory, stock, and sales management for books",
    tag: "Academic Project",
    date: "May 2024",
    stack: [TECH.java, TECH.mysql],
    features: [
      "Book inventory and stock levels",
      "Sales and product records",
      "Add, edit, and delete book entries",
    ],
    description:
      "A Java application for managing book inventory, stock levels, sales, and product records.",
    contributions: [
      "Developed the Java application to manage book inventory, stock levels, sales, and product records.",
      "Implemented CRUD operations for book and inventory management.",
      "Built a user interface for managing inventory and sales transactions.",
    ],
  },
  {
    title: "Jeepney Fare Tracker System",
    subtitle: "Fare calculator by passenger type, distance, and rate",
    tag: "Academic Project",
    date: "November 2023",
    stack: [TECH.c],
    features: [
      "Fares by passenger type",
      "Distance-based rate computation",
      "Menu-driven navigation",
    ],
    description:
      "A C application that calculates jeepney fares based on passenger type, distance, and fare rates.",
    contributions: [
      "Developed the C application to calculate fares by passenger type, distance, and fare rates.",
      "Implemented fare calculation and validation logic.",
      "Built a menu-driven interface for fare computation and system navigation.",
    ],
  },
];

function ModalCloseButton({ label, className = "" }) {
  return (
    <DialogClose asChild>
      <Button
        type="button"
        size="icon"
        aria-label={label}
        className={`shrink-0 ${className}`}
      >
        <X className="size-4" aria-hidden="true" />
      </Button>
    </DialogClose>
  );
}

function VisitButton({ url, title, className = "" }) {
  if (!url) return null;

  return (
    <Button
      type="button"
      variant="outline"
      onClick={() => window.open(url, "_blank", "noopener,noreferrer")}
      aria-label={`Visit the ${title} website (opens in a new tab)`}
      className={`shrink-0 flex-row gap-1.5 whitespace-nowrap text-[13px] ${className}`}
    >
      <Globe className="size-3.5 shrink-0" aria-hidden="true" />
      <span>Visit Website</span>
    </Button>
  );
}

function FeaturePanel({ project }) {
  if (!project.features?.length) return null;

  return (
    <div className="flex aspect-[2/1] w-full flex-col justify-center gap-2 overflow-hidden rounded-lg border border-border bg-muted/40 px-4 py-3">
      <p className="text-[13px] font-semibold text-muted-foreground">
        Key features
      </p>

      <ul className="space-y-2">
        {project.features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-2 text-sm leading-snug text-foreground"
          >
            <Check
              className="mt-0.5 size-4 shrink-0 text-primary"
              aria-hidden="true"
            />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectPreview({ project, onView }) {
  const image = project.images?.[0];

  if (!image) return <FeaturePanel project={project} />;

  return (
    <button
      type="button"
      onClick={() => onView(project, 0)}
      aria-label={`View ${project.title} project images`}
      className="group relative block w-full cursor-zoom-in overflow-hidden rounded-lg border border-border bg-muted text-left outline-none transition-colors hover:border-primary focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="aspect-[2/1] w-full overflow-hidden">
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          draggable={false}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100" />

      <span className="absolute bottom-2.5 left-3.5 text-[13px] font-medium text-white underline decoration-white/60 underline-offset-4">
        View the images
      </span>

      <span className="absolute bottom-2.5 right-3.5 text-[11px] text-white/80">
        {project.images.length}{" "}
        {project.images.length === 1 ? "image" : "images"}
      </span>
    </button>
  );
}

/* Technology badges: icon color follows light/dark mode */
function TechList({ stack }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies used">
      {stack.map(({ name, icon: Icon, light, dark }) => (
        <li key={name}>
          <Badge
            variant="outline"
            style={{ "--brand-l": light, "--brand-d": dark }}
            className="gap-1.5 border-border bg-muted/50 text-[11px] text-foreground [--brand:var(--brand-l)] dark:[--brand:var(--brand-d)]"
          >
            <span
              aria-hidden="true"
              className="inline-flex text-[color:var(--brand)]"
            >
              <Icon />
            </span>
            {name}
          </Badge>
        </li>
      ))}
    </ul>
  );
}

function ProjectCard({ project, index, onView, onDetails }) {
  return (
    <Reveal from={index === 0 ? "left" : "right"} className="h-full">
      <Card className="flex h-full min-h-[440px] flex-col overflow-hidden border border-border bg-card text-card-foreground shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg dark:shadow-black/20">
        <CardHeader className="gap-2.5 pb-3">
          <Badge
            variant="secondary"
            className="w-fit border border-border bg-muted text-[11px] text-foreground"
          >
            {project.tag}
          </Badge>

          <CardTitle className="text-xl font-bold tracking-tight sm:text-2xl">
            {project.title}
          </CardTitle>

          <CardDescription className="text-sm leading-relaxed text-muted-foreground">
            {project.subtitle}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-1 flex-col gap-4">
          {/* Screenshot preview, or a key features panel of the same size */}
          <ProjectPreview project={project} onView={onView} />

          <TechList stack={project.stack} />
        </CardContent>

        <CardFooter className="mt-auto flex-wrap justify-between gap-x-3 gap-y-2.5 border-t border-border bg-muted/20 pt-3.5">
          <span className="text-[13px] text-muted-foreground">
            {project.date}
          </span>

          <div className="flex flex-wrap items-center justify-end gap-2.5">
            <VisitButton url={project.url} title={project.title} />

            <Button
              onClick={() => onDetails(project)}
              className="shrink-0 gap-1.5 text-[13px]"
            >
              Details
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </Button>
          </div>
        </CardFooter>
      </Card>
    </Reveal>
  );
}

function DetailsDialog({ project, onClose }) {
  return (
    <Dialog
      open={Boolean(project)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent
        showCloseButton={false}
        onOpenAutoFocus={(event) => event.preventDefault()}
        className="max-h-[88dvh] w-[calc(100%-2rem)] max-w-[calc(100%-2rem)] gap-5 overflow-x-hidden overflow-y-auto border border-border bg-background p-4 text-foreground shadow-2xl sm:max-w-2xl sm:p-6 md:max-w-3xl lg:max-w-5xl lg:p-8"
      >
        {project && (
          <>
            {/* Close button */}
            <ModalCloseButton
              label="Close project details"
              className="absolute top-4 right-4 sm:top-5 sm:right-5"
            />

            <DialogHeader className="min-w-0 space-y-2.5 pr-12 text-left">
              <Badge
                variant="secondary"
                className="w-fit border border-border bg-muted text-[11px] text-foreground"
              >
                {project.tag}
              </Badge>

              <DialogTitle className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {project.title}
              </DialogTitle>

              <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
                {project.subtitle}
              </DialogDescription>

              <p className="text-[13px] text-muted-foreground">
                {project.date}
              </p>
            </DialogHeader>

            <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
              <div className="min-w-0 space-y-6">
                <section className="space-y-2.5">
                  <h3 className="text-base font-semibold text-foreground">
                    About the Project
                  </h3>

                  <p className="text-sm leading-6 text-muted-foreground">
                    {project.description}
                  </p>
                </section>

                <section className="space-y-2.5">
                  <h3 className="text-base font-semibold text-foreground">
                    My Contributions
                  </h3>

                  <ul className="list-disc space-y-2.5 pl-5 text-sm leading-6 text-muted-foreground marker:text-foreground">
                    {project.contributions.map((item, index) => (
                      <li key={`${project.title}-contribution-${index}`}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <aside className="h-fit min-w-0 space-y-4 rounded-xl border border-border bg-card p-4 text-card-foreground shadow-sm">
                <h3 className="text-base font-semibold text-foreground">
                  Technologies Used
                </h3>

                <TechList stack={project.stack} />

                {project.url && (
                  <VisitButton
                    url={project.url}
                    title={project.title}
                    className="w-full"
                  />
                )}
              </aside>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function ShotViewer({ viewer, onClose }) {
  const [current, setCurrent] = useState(0);

  const project = viewer?.project;
  const images = project?.images ?? [];
  const activeImage = images[current];

  useEffect(() => {
    if (viewer) {
      setCurrent(viewer.index ?? 0);
    }
  }, [viewer]);

  useEffect(() => {
    if (!viewer) return;

    const handleKeyDown = (event) => {
      if (event.key === "ArrowRight") {
        setCurrent((index) => Math.min(index + 1, images.length - 1));
      }

      if (event.key === "ArrowLeft") {
        setCurrent((index) => Math.max(index - 1, 0));
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [viewer, images.length]);

  const showPrevious = () => {
    setCurrent((index) => Math.max(index - 1, 0));
  };

  const showNext = () => {
    setCurrent((index) => Math.min(index + 1, images.length - 1));
  };

  return (
    <Dialog
      open={Boolean(viewer)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent
        showCloseButton={false}
        onOpenAutoFocus={(event) => event.preventDefault()}
        className="flex h-[min(90dvh,860px)] w-[calc(100%-1rem)] max-w-[calc(100%-1rem)] flex-col gap-0 overflow-hidden rounded-2xl border border-border bg-background p-3.5 text-foreground shadow-2xl sm:w-[92vw] sm:max-w-6xl sm:p-5 lg:p-6"
      >
        {project && activeImage && (
          <>
            {/* Header */}
            <div className="mb-3 flex shrink-0 items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="mb-1.5 text-[11px] font-semibold tracking-[0.2em] text-muted-foreground sm:text-xs">
                  INSIDE THE PROJECT
                </p>

                <DialogTitle className="truncate text-lg font-bold tracking-tight text-foreground sm:text-xl">
                  {project.title}
                </DialogTitle>

                <DialogDescription className="sr-only">
                  Browse screenshots from the {project.title} project.
                </DialogDescription>
              </div>

              <ModalCloseButton label="Close image gallery" />
            </div>

            {/* Framed image, centered */}
            <div className="flex min-h-0 flex-1 items-center justify-center">
              <img
                key={activeImage.src}
                src={activeImage.src}
                alt={activeImage.alt}
                draggable={false}
                className="max-h-full max-w-full select-none rounded-xl border border-border object-contain shadow-lg"
              />
            </div>

            {/* Caption */}
            <p className="shrink-0 py-2.5 text-center text-[13px] text-muted-foreground">
              {activeImage.alt}
            </p>

            {/* Bottom bar: thumbnails on the left, navigation on the right */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-t border-border pt-3">
              <div className="min-w-0 overflow-x-auto">
                <div className="flex w-max gap-2.5 p-1">
                  {images.map((image, index) => (
                    <button
                      key={`${project.title}-thumbnail-${index}`}
                      type="button"
                      onClick={() => setCurrent(index)}
                      aria-label={`View image ${index + 1}`}
                      aria-current={current === index ? "true" : undefined}
                      className={`relative h-12 w-[4.5rem] shrink-0 overflow-hidden rounded-md border-2 bg-muted transition-all sm:h-14 sm:w-20 ${
                        current === index
                          ? "border-primary opacity-100"
                          : "border-border opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={image.src}
                        alt=""
                        draggable={false}
                        className="h-full w-full object-cover"
                      />

                      <span className="absolute right-1 bottom-1 rounded bg-black/70 px-1 py-0.5 text-[9px] font-semibold text-white">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {images.length > 1 && (
                <div className="flex shrink-0 items-center gap-2.5">
                  <Button
                    type="button"
                    size="icon"
                    onClick={showPrevious}
                    disabled={current === 0}
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="size-4" />
                  </Button>

                  <span className="hidden min-w-12 text-center text-[13px] tabular-nums text-muted-foreground sm:block">
                    {current + 1} / {images.length}
                  </span>

                  <Button
                    type="button"
                    size="icon"
                    onClick={showNext}
                    disabled={current === images.length - 1}
                    aria-label="Next image"
                  >
                    <ChevronRight className="size-4" />
                  </Button>
                </div>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

/* Main Projects section */
function Projects() {
  const [viewer, setViewer] = useState(null);
  const [details, setDetails] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);

  useEffect(() => {
    document.title = "Projects | Zandro Delgado";
  }, []);

  const projectsPerPage = 2;
  const totalPages = Math.ceil(projects.length / projectsPerPage);

  const visibleProjects = projects.slice(
    currentPage * projectsPerPage,
    currentPage * projectsPerPage + projectsPerPage,
  );

  const goToPreviousPage = () => {
    setCurrentPage((page) => Math.max(0, page - 1));
  };

  const goToNextPage = () => {
    setCurrentPage((page) => Math.min(totalPages - 1, page + 1));
  };

  const openViewer = (project, index = 0) => {
    setViewer({ project, index });
  };

  return (
    <>
      <section
        id="projects"
        className="relative flex min-h-svh items-center overflow-x-clip px-4 pb-8 pt-24 sm:px-6"
      >
        {/* Background effect */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-30 dark:opacity-50"
        >
          <GhostFibers
            glowColor="#8b5cf6"
            speed={0.4}
            threads={64}
            particles={0.4}
            glow={0.8}
            vignette={0.3}
            mouseInteraction
            hoverEffect="focus"
            pulseOnClick={false}
          />
        </div>

        {/* Same container width as About.jsx */}
        <div className="relative z-10 mx-auto w-full max-w-6xl">
          <Reveal>
            <GradientText className="text-4xl font-bold tracking-tight sm:text-5xl">
              Projects
            </GradientText>
          </Reveal>

          <GrowRule delay={250} />

          {/* Two project cards per page */}
          <div className="mt-8 grid items-stretch gap-6 sm:grid-cols-2">
            {visibleProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
                onView={openViewer}
                onDetails={setDetails}
              />
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-8 flex flex-col gap-4 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[13px] text-muted-foreground">
              Showing{" "}
              <span className="font-medium text-foreground">
                {currentPage * projectsPerPage + 1}
                {"–"}
                {Math.min((currentPage + 1) * projectsPerPage, projects.length)}
              </span>{" "}
              of {projects.length} projects
            </p>

            <div className="flex items-center justify-between gap-3.5 sm:justify-end">
              <Button
                variant="outline"
                size="icon"
                onClick={goToPreviousPage}
                disabled={currentPage === 0}
                aria-label="Previous projects"
                className="border-border bg-background text-foreground hover:bg-muted hover:text-foreground"
              >
                <ChevronLeft className="size-4" />
              </Button>

              <div
                className="flex min-w-16 items-center justify-center gap-2 text-[13px]"
                aria-live="polite"
              >
                <span className="font-semibold tabular-nums text-foreground">
                  {String(currentPage + 1).padStart(2, "0")}
                </span>

                <span className="text-muted-foreground">/</span>

                <span className="tabular-nums text-muted-foreground">
                  {String(totalPages).padStart(2, "0")}
                </span>
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={goToNextPage}
                disabled={currentPage >= totalPages - 1}
                aria-label="Next projects"
                className="border-border bg-background text-foreground hover:bg-muted hover:text-foreground"
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Project details modal */}
      <DetailsDialog project={details} onClose={() => setDetails(null)} />

      {/* Project screenshot gallery */}
      <ShotViewer viewer={viewer} onClose={() => setViewer(null)} />
    </>
  );
}

export default Projects;
