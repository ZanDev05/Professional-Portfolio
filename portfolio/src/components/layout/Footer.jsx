import { Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

import { Button } from "@/components/ui/button";
import Logo from "@/components/ui/Logo";
import RotatingText from "@/components/ui/RotatingText";

const EMAIL = "zandrodelgado33@gmail.com";

const rotatingWords = [
  "something.",
  "web apps.",
  "REST APIs.",
  "databases.",
  "together.",
];

const links = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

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

function Footer() {
  return (
    <footer className="relative border-t border-border bg-background/70 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-8 border-b border-border py-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs text-muted-foreground">
              Open to internship and OJT opportunities
            </p>

            <h2 className="mt-3 flex flex-wrap items-baseline gap-x-3 text-3xl font-bold tracking-tight sm:text-4xl">
              <span>Let&apos;s build</span>
              <RotatingText
                texts={rotatingWords}
                effect="slide"
                rotationInterval={2600}
                staggerDuration={0.03}
                staggerFrom="first"
                splitLevelClassName="overflow-hidden pb-1"
              />
            </h2>

            <a
              href={`mailto:${EMAIL}`}
              className="group relative mt-4 inline-block font-mono text-sm text-muted-foreground transition-colors hover:text-foreground sm:text-base"
            >
              {EMAIL}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-1 h-0.5 origin-left scale-x-0 bg-linear-to-r from-hover-1 via-hover-2 to-hover-3 transition-transform duration-300 group-hover:scale-x-100"
              />
            </a>
          </div>

          <ul className="flex items-center gap-3">
            {contacts.map(({ label, href, icon: Icon, external }) => (
              <li key={label}>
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
                        ? { target: "_blank", rel: "noreferrer noopener" }
                        : {})}
                    />
                  }
                >
                  <Icon className="size-5" />
                </Button>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <a href="#home" aria-label="Back to the top">
              <Logo className="size-12" />
            </a>
            <div>
              <p className="font-heading text-lg leading-tight font-bold">
                Zandro Delgado
              </p>
              <p className="text-sm text-muted-foreground">
                Cebu City, Philippines
              </p>
            </div>
          </div>

          <ul className="flex flex-wrap items-center gap-x-1 gap-y-1">
            {links.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="relative block px-3 py-2 text-sm font-medium text-muted-foreground transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-linear-to-r after:from-hover-1 after:via-hover-2 after:to-hover-3 after:transition-transform after:duration-300 hover:text-foreground hover:after:scale-x-100"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border py-4 text-center font-mono text-xs text-muted-foreground">
        © {new Date().getFullYear()} Zandro Francis J. Delgado. All rights
        reserved.
      </div>
    </footer>
  );
}

export default Footer;
