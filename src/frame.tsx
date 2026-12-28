import type { ComponentChildren } from "preact";
import { useEffect, useRef } from "preact/hooks";
import { themeSwitch } from "./switch.ts";

/**
 * A switch between sun and moon. Hidden until a script runs it: Preact does so where this
 * component is rendered in the browser, and startThemeSwitches() on pages that are plain HTML.
 */
export function ThemeSwitch(): ComponentChildren {
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => (button.current ? themeSwitch(button.current) : undefined), []);
  return (
    <button
      ref={button}
      type="button"
      role="switch"
      aria-checked="false"
      aria-label="Dark mode"
      className="theme"
      data-theme-switch
      hidden
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10M12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
      </svg>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z" />
      </svg>
    </button>
  );
}

export interface PageLink {
  href: string;
  label: string;
  /** The page being shown, or the section it belongs to. */
  current?: boolean;
}

export interface TopBarProps {
  name: string;
  /** Where the name leads. */
  home: string;
  links: PageLink[];
}

export function TopBar({ name, home, links }: TopBarProps): ComponentChildren {
  return (
    <header className="top">
      <a className="name" href={home}>
        {name}
      </a>
      <nav aria-label="Site">
        {links.map(({ href, label, current }) => (
          <a key={href} href={href} aria-current={current ? "page" : undefined}>
            {label}
          </a>
        ))}
      </nav>
      <ThemeSwitch />
    </header>
  );
}

/** Everything around the content of a page. Goes straight into the body. */
export function Frame({
  footer,
  children,
  ...bar
}: TopBarProps & {
  footer: ComponentChildren;
  children: ComponentChildren;
}): ComponentChildren {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <TopBar {...bar} />
      <main id="main">{children}</main>
      <footer>{footer}</footer>
    </>
  );
}
