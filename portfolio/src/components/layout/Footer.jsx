import { ArrowUp, Mail, Rocket } from "lucide-react";

import { Button } from "@/components/ui/button";

const EMAIL = "zandrodelgado33@gmail.com";

// Replace these with your real profile URLs
const socials = [
  { label: "GitHub", href: "https://github.com/ZanDev05" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/zandro-francis-delgado-519b372a2/" },
];

function Footer() {
  return (
    <footer className="border-t border-border bg-background/60 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-10 sm:px-6 md:flex-row md:justify-between">
        <div className="flex flex-col items-center gap-2 md:items-start">
          <a href="#home" className="flex items-center gap-2 font-semibold">
            <Rocket className="size-5 text-accent" />
            Zandro Delgado
          </a>
          <p className="text-sm text-muted-foreground">
            BSIT Student | Full-Stack Developer · Cebu City, Philippines
          </p>
        </div>

        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
          <li>
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-accent"
            >
              <Mail className="size-4" />
              Email
            </a>
          </li>
          {socials.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground transition-colors hover:text-accent"
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <Button asChild variant="outline" size="sm">
              <a href="#home" aria-label="Back to top">
                <ArrowUp className="size-4" />
                Top
              </a>
            </Button>
          </li>
        </ul>
      </div>

      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Zandro Francis J. Delgado. All rights
        reserved.
      </div>
    </footer>
  );
}

export default Footer;
