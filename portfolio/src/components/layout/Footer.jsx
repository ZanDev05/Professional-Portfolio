import { Link } from "react-router-dom";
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
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  // { label: "Experience", to: "/experience" },
  { label: "Contact", to: "/contact" },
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
        <div className="flex flex-col gap-6 border-b border-border py-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] text-muted-foreground">
              Open to internship and OJT opportunities
            </p>

            <h2 className="mt-2.5 flex flex-wrap items-baseline gap-x-2.5 text-2xl font-bold tracking-tight sm:text-3xl">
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
          </div>

          <ul className="flex items-center gap-2.5">
            {contacts.map(({ label, href, icon: Icon, external }) => (
              <li key={label}>
                <Button
                  variant="outline"
                  size="icon"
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
                  <Icon className="size-4.5" />
                </Button>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3.5">
            <Link to="/" aria-label="Back home">
              <Logo className="size-10" />
            </Link>
            <div>
              <p className="font-heading text-base leading-tight font-bold">
                Zandro Delgado
              </p>
              <p className="text-[13px] text-muted-foreground">
                Cebu City, Philippines
              </p>
            </div>
          </div>

          <ul className="flex flex-wrap items-center gap-x-1 gap-y-1">
            {links.map(({ label, to }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="relative block px-2.5 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors after:absolute after:inset-x-2.5 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-linear-to-r after:from-hover-1 after:via-hover-2 after:to-hover-3 after:transition-transform after:duration-300 hover:text-foreground hover:after:scale-x-100"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border py-3 text-center font-mono text-[11px] text-muted-foreground">
        © {new Date().getFullYear()} Zandro Francis J. Delgado. All rights
        reserved.
      </div>
    </footer>
  );
}

export default Footer;
