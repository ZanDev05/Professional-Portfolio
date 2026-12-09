import { useEffect, useRef, useState } from "react";
import {
  SiDjango,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSupabase,
  SiUnity,
  SiVercel,
  SiRender,
  SiBlender,
  SiMysql,
  SiC,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { ExternalLink, X, ChevronLeft, ChevronRight } from "lucide-react";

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

/* Automatically load project screenshots */
const hiveImages = Object.entries(
  import.meta.glob("/src/assets/projects/hive/*.{png,jpg,jpeg,webp}", {
    eager: true,
    import: "default",
  }),
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, src], index) => ({
    src,
    alt: `HIVe project screenshot ${index + 1}`,
  }));

const safeSpaceImages = Object.entries(
  import.meta.glob("/src/assets/projects/safespace/*.{png,jpg,jpeg,webp}", {
    eager: true,
    import: "default",
  }),
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, src], index) => ({
    src,
    alt: `SafeSpace project screenshot ${index + 1}`,
  }));

/* Animation preference */
const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Scroll reveal hook */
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

/* Reveal animation component */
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

/* Animated heading underline */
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
      style={{
        transitionDelay: shown ? `${delay}ms` : "0ms",
      }}
    />
  );
}

/* Project information */
const projects = [
  {
    title: "HIVe",
    subtitle:
      "A gamified HIV education platform with AI-driven behavioral risk assessment and public health decision support in the Philippines",
    tag: "Capstone Project",
    date: "April 2026 – Present",
    images: hiveImages,
    stack: [
      { icon: <SiReact />, name: "React.js" },
      { icon: <SiDjango />, name: "Django" },
      { icon: <SiSupabase />, name: "Supabase" },
      { icon: <SiPostgresql />, name: "PostgreSQL" },
      { icon: <SiUnity />, name: "Unity" },
      { icon: <SiBlender />, name: "Blender" },
      { icon: <SiVercel />, name: "Vercel" },
      { icon: <SiRender />, name: "Render" },
    ],
    description:
      "HIVe is a capstone project that combines a React frontend, a Django backend, PostgreSQL through Supabase, and a Unity-based 3D educational game. It uses an Ordinal Logistic Regression model to analyze aggregated player decision-making patterns and classify behavioral risk levels, supporting public health decision-making in the Philippines.",
    contributions: [
      "Developing a gamified HIV education platform using React.js, Django, PostgreSQL/Supabase, and Unity.",
      "Implementing backend APIs, database structures, authentication, authorization, and data workflows.",
      "Developing an Ordinal Logistic Regression workflow to classify behavioral risk levels from aggregated player decisions.",
    ],
  },
  {
    title: "SafeSpace",
    subtitle: "Digital assistant for the Guidance Evening Office",
    tag: "Academic Project",
    date: "December 2025",
    images: safeSpaceImages,
    stack: [
      { icon: <SiDjango />, name: "Django" },
      { icon: <SiReact />, name: "React.js" },
      { icon: <SiSupabase />, name: "Supabase" },
      { icon: <SiVercel />, name: "Vercel" },
      { icon: <SiRender />, name: "Render" },
    ],
    description:
      "SafeSpace is a web-based digital assistant for the Guidance Evening Office that streamlines appointment scheduling and evaluation.",
    contributions: [
      "Developed the web application using Django, React.js, and Supabase.",
      "Implemented authentication, authorization, and database structures for secure data management.",
      "Deployed the frontend on Vercel and the backend on Render.",
    ],
  },
  {
    title: "GRAMARSYNC",
    subtitle: "L E Gramar inventory and expense tracking system",
    tag: "Academic Project",
    date: "June 2025",
    stack: [
      { icon: <SiPython />, name: "Python" },
      { icon: <SiPostgresql />, name: "PostgreSQL" },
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
    stack: [
      { icon: <FaJava />, name: "Java" },
      { icon: <SiMysql />, name: "MySQL" },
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
    stack: [{ icon: <SiC />, name: "C" }],
    description:
      "A C application that calculates jeepney fares based on passenger type, distance, and fare rates.",
    contributions: [
      "Developed the C application to calculate fares by passenger type, distance, and fare rates.",
      "Implemented fare calculation and validation logic.",
      "Built a menu-driven interface for fare computation and system navigation.",
    ],
  },
];

/* Project image preview inside each card */
function ProjectPreview({ project, onView }) {
  const image = project.images?.[0];

  if (!image) return null;

  return (
    <button
      type="button"
      onClick={() => onView(project, 0)}
      aria-label={`View ${project.title} project images`}
      className="group relative block w-full cursor-zoom-in overflow-hidden rounded-lg border border-border bg-muted text-left outline-none transition-colors hover:border-primary focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="aspect-[16/9] w-full overflow-hidden">
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          draggable={false}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100" />

      <span className="absolute bottom-3 left-4 text-sm font-medium text-white underline decoration-white/60 underline-offset-4">
        View the images
      </span>

      <span className="absolute bottom-3 right-4 text-xs text-white/80">
        {project.images.length}{" "}
        {project.images.length === 1 ? "image" : "images"}
      </span>
    </button>
  );
}

/* Technology badges */
function TechList({ stack }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
      {stack.map((tech) => (
        <li key={tech.name}>
          <Badge
            variant="outline"
            className="gap-1.5 border-border bg-muted/50 text-foreground"
          >
            <span aria-hidden="true">{tech.icon}</span>
            {tech.name}
          </Badge>
        </li>
      ))}
    </ul>
  );
}

/* Individual project card */
function ProjectCard({ project, index, onView, onDetails }) {
  return (
    <Reveal from={index === 0 ? "left" : "right"} className="h-full">
      <Card className="flex h-full min-h-[500px] flex-col overflow-hidden border border-border bg-card text-card-foreground shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg dark:shadow-black/20">
        <CardHeader className="gap-3 pb-4">
          <Badge
            variant="secondary"
            className="w-fit border border-border bg-muted text-foreground"
          >
            {project.tag}
          </Badge>

          <CardTitle className="text-2xl font-bold tracking-tight sm:text-3xl">
            {project.title}
          </CardTitle>

          <CardDescription className="text-base leading-relaxed text-muted-foreground">
            {project.subtitle}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-1 flex-col gap-5">
          {/* Only projects with images show a preview */}
          <ProjectPreview project={project} onView={onView} />

          <TechList stack={project.stack} />
        </CardContent>

        <CardFooter className="mt-auto justify-between gap-4 border-t border-border bg-muted/20 pt-4">
          <span className="text-sm text-muted-foreground">{project.date}</span>

          <Button onClick={() => onDetails(project)} className="shrink-0 gap-2">
            Details
            <ExternalLink className="size-4" aria-hidden="true" />
          </Button>
        </CardFooter>
      </Card>
    </Reveal>
  );
}

/* Project details modal */
function DetailsDialog({ project, onClose }) {
  return (
    <Dialog
      open={Boolean(project)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-6xl gap-6 overflow-y-auto border border-border bg-background p-5 text-foreground shadow-2xl sm:p-8 lg:p-10">
        {project && (
          <>
            <DialogHeader className="space-y-3 pr-6">
              <Badge
                variant="secondary"
                className="w-fit border border-border bg-muted text-foreground"
              >
                {project.tag}
              </Badge>

              <DialogTitle className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {project.title}
              </DialogTitle>

              <DialogDescription className="text-base leading-relaxed text-muted-foreground">
                {project.subtitle}
              </DialogDescription>

              <p className="text-sm text-muted-foreground">{project.date}</p>
            </DialogHeader>

            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_19rem]">
              <div className="space-y-8">
                <section className="space-y-3">
                  <h3 className="text-lg font-semibold text-foreground">
                    About the Project
                  </h3>

                  <p className="text-base leading-7 text-muted-foreground">
                    {project.description}
                  </p>
                </section>

                <section className="space-y-3">
                  <h3 className="text-lg font-semibold text-foreground">
                    My Contributions
                  </h3>

                  <ul className="list-disc space-y-3 pl-5 text-base leading-7 text-muted-foreground marker:text-foreground">
                    {project.contributions.map((item, index) => (
                      <li key={`${project.title}-contribution-${index}`}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <aside className="h-fit space-y-5 rounded-xl border border-border bg-card p-5 text-card-foreground shadow-sm">
                <h3 className="text-lg font-semibold text-foreground">
                  Technologies Used
                </h3>

                <TechList stack={project.stack} />
              </aside>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

/* Full-size project image gallery modal */
function ShotViewer({ viewer, onClose }) {
  const [current, setCurrent] = useState(0);

  const project = viewer?.project;
  const images = project?.images ?? [];
  const activeImage = images[current];

  /* Reset the selected image when another project is opened */
  useEffect(() => {
    if (viewer) {
      setCurrent(viewer.index ?? 0);
    }
  }, [viewer]);

  /* Navigate between images using the keyboard */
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
        className="flex h-[min(94dvh,950px)] w-[calc(100%-1rem)] max-w-7xl flex-col gap-0 overflow-hidden rounded-2xl border border-border bg-background p-4 text-foreground shadow-2xl sm:w-[95vw] sm:p-6 lg:p-8"
      >
        {project && activeImage && (
          <>
            {/* Gallery header */}
            <div className="mb-5 flex shrink-0 items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-muted-foreground sm:text-sm">
                  INSIDE THE PROJECT
                </p>

                <DialogTitle className="truncate text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                  {project.title}
                </DialogTitle>

                <DialogDescription className="sr-only">
                  Browse screenshots from the {project.title} project.
                </DialogDescription>
              </div>

              <DialogClose asChild>
                <button
                  type="button"
                  aria-label="Close image gallery"
                  className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X className="size-5" />
                </button>
              </DialogClose>
            </div>

            {/* Main image area */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl border border-border bg-black/5 dark:bg-black/30">
              <img
                key={activeImage.src}
                src={activeImage.src}
                alt={activeImage.alt}
                draggable={false}
                className="h-full w-full select-none object-contain"
              />

              {/* Previous image */}
              {images.length > 1 && (
                <button
                  type="button"
                  onClick={showPrevious}
                  disabled={current === 0}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-black/80 disabled:cursor-not-allowed disabled:opacity-30 sm:left-5 sm:size-12"
                >
                  <ChevronLeft className="size-6" />
                </button>
              )}

              {/* Next image */}
              {images.length > 1 && (
                <button
                  type="button"
                  onClick={showNext}
                  disabled={current === images.length - 1}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-black/80 disabled:cursor-not-allowed disabled:opacity-30 sm:right-5 sm:size-12"
                >
                  <ChevronRight className="size-6" />
                </button>
              )}
            </div>

            {/* Image caption */}
            <div className="shrink-0 py-3 text-center">
              <p className="text-sm text-muted-foreground">{activeImage.alt}</p>

              <p className="mt-1 text-xs text-muted-foreground">
                Image {current + 1} of {images.length}
              </p>
            </div>

            {/* Thumbnail navigation */}
            {images.length > 1 && (
              <div className="shrink-0 overflow-x-auto border-t border-border pt-4">
                <div className="flex w-max min-w-full justify-center gap-3 pb-1">
                  {images.map((image, index) => (
                    <button
                      key={`${project.title}-thumbnail-${index}`}
                      type="button"
                      onClick={() => setCurrent(index)}
                      aria-label={`View image ${index + 1}`}
                      aria-current={current === index ? "true" : undefined}
                      className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 bg-muted transition-all sm:h-20 sm:w-32 ${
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

                      <span className="absolute bottom-1 right-1 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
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
        className="relative flex min-h-svh items-center overflow-x-clip px-4 pb-10 pt-28 sm:px-6"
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
            <GradientText className="text-5xl font-bold tracking-tight sm:text-6xl">
              Projects
            </GradientText>
          </Reveal>

          <GrowRule delay={250} />

          {/* Two slightly larger project cards per page */}
          <div className="mt-10 grid items-stretch gap-8 sm:grid-cols-2">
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
          <div className="mt-10 flex flex-col gap-5 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              Showing{" "}
              <span className="font-medium text-foreground">
                {currentPage * projectsPerPage + 1}
                {"–"}
                {Math.min((currentPage + 1) * projectsPerPage, projects.length)}
              </span>{" "}
              of {projects.length} projects
            </p>

            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <Button
                variant="outline"
                size="icon"
                onClick={goToPreviousPage}
                disabled={currentPage === 0}
                aria-label="Previous projects"
                className="border-border bg-background text-foreground hover:bg-muted hover:text-foreground"
              >
                <ChevronLeft className="size-5" />
              </Button>

              <div
                className="flex min-w-20 items-center justify-center gap-2 text-sm"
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
                <ChevronRight className="size-5" />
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
