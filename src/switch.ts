type Theme = "light" | "dark";

const key = "theme";

/** The visitor's own choice, or undefined to follow the system. */
const toChoice = (value: string | null | undefined): Theme | undefined =>
  value === "light" || value === "dark" ? value : undefined;

/** The stylesheet reads data-theme. Without it, the colours follow the system. */
function apply(choice: Theme | undefined): void {
  if (choice) document.documentElement.dataset["theme"] = choice;
  else delete document.documentElement.dataset["theme"];
}

function remember(choice: Theme): void {
  try {
    localStorage.setItem(key, choice);
  } catch {
    // Storage is blocked: the choice lasts for this page only.
  }
}

/**
 * Runs one light and dark switch, and shows it. theme.js has already applied a saved choice.
 * Returns a function that stops it.
 */
export function themeSwitch(button: HTMLElement): () => void {
  const system = matchMedia("(prefers-color-scheme: dark)");
  const stop = new AbortController();
  const { signal } = stop;
  const current = (): Theme =>
    toChoice(document.documentElement.dataset["theme"]) ?? (system.matches ? "dark" : "light");
  const showState = (): void =>
    button.setAttribute("aria-checked", String(current() === "dark"));
  button.addEventListener(
    "click",
    () => {
      const next = current() === "dark" ? "light" : "dark";
      apply(next);
      remember(next);
      showState();
    },
    { signal },
  );
  system.addEventListener("change", showState, { signal });
  // Another tab changed it. The key is null when all storage was cleared.
  addEventListener(
    "storage",
    (event) => {
      if (event.key !== key && event.key !== null) return;
      apply(toChoice(event.newValue));
      showState();
    },
    { signal },
  );
  showState();
  button.hidden = false;
  return () => stop.abort();
}

/** For pages that are plain HTML in the browser. The component starts itself where Preact runs. */
export function startThemeSwitches(): void {
  for (const button of document.querySelectorAll<HTMLElement>("[data-theme-switch]")) {
    themeSwitch(button);
  }
}
