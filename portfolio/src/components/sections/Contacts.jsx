import { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail, MapPin, Phone, Send, Trash2 } from "lucide-react";

import GradientText from "@/components/ui/GradientText";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import CursorGrid from "@/components/ui/CursorGrid";
import WarpText from "@/components/ui/WarpText";

const MY_EMAIL = "zandrodelgado33@gmail.com";

const contactDetails = [
  {
    label: "Email",
    value: MY_EMAIL,
    href: `mailto:${MY_EMAIL}`,
    icon: Mail,
  },
  {
    label: "Phone",
    value: "+63 927 365 0567",
    href: "tel:+639273650567",
    icon: Phone,
  },
  {
    label: "Location",
    value: "Cebu City, Philippines",
    href: "https://www.google.com/maps/search/?api=1&query=Cebu+City%2C+Philippines",
    icon: MapPin,
    external: true,
  },
];

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

  const hiddenTransform = {
    up: state === "above" ? "-translate-y-10" : "translate-y-10",
    left: "-translate-x-16",
    right: "translate-x-16",
    zoom: "scale-90",
  };

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        shown
          ? "translate-x-0 translate-y-0 scale-100 opacity-100"
          : `opacity-0 ${hiddenTransform[from]}`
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
      className={`mt-3 block h-[3px] w-20 origin-left bg-foreground transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        shown ? "scale-x-100" : "scale-x-0"
      }`}
      style={{ transitionDelay: shown ? `${delay}ms` : "0ms" }}
    />
  );
}

function ComposeEmail() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [copyStatus, setCopyStatus] = useState("Copy");

  const copyEmail = async () => {
    const text = `To: ${MY_EMAIL}\nSubject: ${subject}\n\n${message}`;

    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus("Copied");
    } catch {
      setCopyStatus("Copy failed");
    }

    setTimeout(() => setCopyStatus("Copy"), 2000);
  };

  const openGmail = (event) => {
    event.preventDefault();

    const params = new URLSearchParams({
      view: "cm",
      fs: "1",
      to: MY_EMAIL,
      su: subject,
      body: message,
    });

    window.open(
      `https://mail.google.com/mail/?${params}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const mailto = `mailto:${MY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

  const clear = () => {
    setSubject("");
    setMessage("");
  };

  return (
    <Card className="gap-0 overflow-hidden rounded-2xl p-0 shadow-xl">
      {/* Email header */}
      <div className="flex items-center gap-3 border-b bg-muted px-7 py-4 text-lg font-medium">
        <Mail className="size-5" aria-hidden="true" />
        New Message
        <Button
          type="button"
          variant="ghost"
          size="lg"
          onClick={copyEmail}
          className="ml-auto text-base"
        >
          {copyStatus === "Copied" ? (
            <Check className="size-5" aria-hidden="true" />
          ) : (
            <Copy className="size-5" aria-hidden="true" />
          )}

          <span aria-live="polite">{copyStatus}</span>
        </Button>
      </div>

      {/* Email form */}
      <form onSubmit={openGmail} className="px-7 pb-7">
        <div className="flex gap-2 border-b py-4 text-lg">
          <span className="text-foreground/80">To</span>
          <span className="break-all">{MY_EMAIL}</span>
        </div>

        <Input
          aria-label="Subject"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          required
          className="h-14 rounded-none border-0 border-b bg-transparent px-0 text-lg shadow-none focus-visible:border-foreground focus-visible:ring-0 dark:bg-transparent md:text-lg"
        />

        <Textarea
          aria-label="Message"
          placeholder="Write your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          className="min-h-72 resize-none rounded-none border-0 border-b bg-transparent px-0 py-4 text-lg shadow-none focus-visible:border-foreground focus-visible:ring-0 dark:bg-transparent md:text-lg"
        />

        {/* Form actions */}
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button
            type="submit"
            size="lg"
            className="h-12 rounded-none px-8 text-base"
          >
            Send with Gmail
            <Send className="size-5" aria-hidden="true" />
          </Button>

          <a
            href={mailto}
            className="text-base text-foreground/80 underline underline-offset-4 hover:text-foreground"
          >
            Use another email app
          </a>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={clear}
            aria-label="Clear message"
            className="ml-auto"
          >
            <Trash2 className="size-5" />
          </Button>
        </div>
      </form>
    </Card>
  );
}

function Contacts() {
  useEffect(() => {
    document.title = "Contact | Zandro Delgado";
  }, []);

  return (
    <section
      id="contact"
      className="relative isolate flex min-h-svh items-center overflow-x-clip px-4 pt-28 pb-10 sm:px-6"
    >
      {/* Background grid */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <CursorGrid
          cellSize={60}
          color="#8B7CF6"
          gridColor="#8B7CF6"
          gridOpacity={0.12}
          radius={160}
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* Main container */}
      <div className="mx-auto w-full max-w-6xl">
        <Reveal from="left">
          <GradientText className="text-5xl font-bold tracking-tight sm:text-6xl">
            Contact
          </GradientText>
        </Reveal>

        <GrowRule delay={250} />

        {/* Contact information and email form */}
        <div className="mt-10 grid items-start gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          {/* Left column */}
          <div>
            <Reveal from="left" delay={300}>
              <h3 className="relative -ml-[1em] inline-block whitespace-nowrap px-[1em] py-[0.5em] text-2xl font-semibold leading-tight text-foreground sm:text-4xl">
                <span className="invisible" aria-hidden="true">
                  Let’s work together
                </span>

                <WarpText
                  text="Let’s work together"
                  fontSize="inherit"
                  fontWeight={600}
                  letterSpacing={0}
                  lineHeight={1.25}
                  warpStrength={0.05}
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    minHeight: 0,
                  }}
                />
              </h3>
            </Reveal>

            <Reveal from="left" delay={400}>
              <p className="mt-2 text-lg text-foreground/85 sm:text-xl">
                I’m open to internship and OJT opportunities, as well as
                suitable entry-level IT and software development roles.
              </p>
            </Reveal>

            <Reveal from="left" delay={500}>
              <p className="mt-5 text-lg text-foreground/85 sm:text-xl">
                Have an opportunity, a project idea, or a question about my
                work? Send me a message and I’ll be glad to hear from you.
              </p>
            </Reveal>

            {/* Contact details */}
            <ul className="mt-10 space-y-5">
              {contactDetails.map(
                ({ label, value, href, icon: Icon, external }, index) => (
                  <li key={label}>
                    <Reveal delay={150 * (index + 1)}>
                      <div className="flex items-center gap-4">
                        <Button
                          variant="outline"
                          size="icon-lg"
                          aria-label={label}
                          title={label}
                          nativeButton={false}
                          render={
                            <a
                              href={href}
                              {...(external
                                ? {
                                    target: "_blank",
                                    rel: "noreferrer noopener",
                                  }
                                : {})}
                            />
                          }
                        >
                          <Icon className="size-5" />
                        </Button>

                        <div className="min-w-0 text-lg">
                          <p className="font-medium">{label}</p>
                          <p className="break-all text-foreground/80">
                            {value}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Right column */}
          <Reveal from="right" delay={400}>
            <ComposeEmail />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Contacts;
