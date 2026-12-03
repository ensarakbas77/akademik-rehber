import Link from "next/link";
import { GithubIcon } from "@/components/icons/github";
import { LogoMark } from "@/components/icons/logo";
import { site } from "@/content/site";
import { Container } from "./container";
import { MobileNav } from "./mobile-nav";
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/80 backdrop-blur">
      <Container className="flex h-14 items-center gap-2">
        <MobileNav />
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-lg text-base font-semibold tracking-tight"
        >
          <LogoMark className="size-7" />
          {site.name}
        </Link>
        <div className="ml-auto flex items-center gap-1">
          <a
            href={site.github}
            className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-surface hover:text-fg motion-reduce:transition-none"
          >
            <GithubIcon className="size-4" />
            <span className="sr-only sm:not-sr-only">GitHub</span>
          </a>
          <ThemeToggle />
        </div>
      </Container>
    </header>
  );
}
