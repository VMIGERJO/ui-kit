import type { ComponentChildren } from "preact";
import { useEffect, useState } from "preact/hooks";

/** Line drawings on a 24 by 24 grid. */
const icons = {
  close: "M6 6l12 12M18 6 6 18",
  closeLoop: "M19 12a7 7 0 1 1-3-5.7M19 3v5h-5",
  download: "M12 4v11M7 10l5 5 5-5M5 20h14",
  edit: "M4 20h4L19 9l-4-4L4 16zM13 7l4 4",
  export: "M12 15V4M7 9l5-5 5 5M5 14v6h14v-6",
  info: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 11v5M12 8h.01",
  next: "m9 5 7 7-7 7",
  openLoop: "M5 19C5 9 19 15 19 5M5 19h.01M19 5h.01",
  plug: "M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4",
  plus: "M12 5v14M5 12h14",
  previous: "m15 5-7 7 7 7",
  reverse: "M7 20V5M3 9l4-4 4 4M17 4v15M13 15l4 4 4-4",
  save: "M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6",
  saved: "m5 12 5 5 9-10",
  spinner: "M12 3a9 9 0 1 1-9 9",
  stop: "M6 6h12v12H6z",
  trash: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5",
  undo: "M9 7 4 12l5 5M4 12h10a5 5 0 0 1 0 10h-2",
  update: "M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5",
  warning: "M12 4 2.5 20h19zM12 10v4M12 17h.01",
} as const;

export type IconName = keyof typeof icons;

interface IconProps {
  name: IconName;
  /** Only for an icon without text next to it. */
  label?: string | undefined;
}

export function Icon({ name, label }: IconProps): ComponentChildren {
  const meaning = label
    ? { role: "img" as const, "aria-label": label }
    : { "aria-hidden": true };
  return (
    <svg
      viewBox="0 0 24 24"
      className={name === "spinner" ? "spinner" : undefined}
      {...meaning}
    >
      <path d={icons[name]} />
    </svg>
  );
}

interface ButtonProps {
  icon: IconName;
  /** Always visible next to the icon. */
  label: string;
  /** What it acts on, for screen readers. */
  subject?: string;
  /** Plain is for what is seldom needed, such as removing. It has no fill. Grey without a look. */
  look?: "primary" | "danger" | "plain";
  submit?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

export function IconButton(props: ButtonProps): ComponentChildren {
  const { icon, label, subject, look, submit, disabled, onClick } = props;
  return (
    <button
      type={submit ? "submit" : "button"}
      className={`icon ${look ?? "quiet"}`}
      aria-label={subject && `${label} ${subject}`}
      disabled={disabled}
      onClick={onClick}
    >
      <Icon name={icon} />
      {label}
    </button>
  );
}

interface ConfirmProps {
  label: string;
  /** What it acts on, for screen readers. */
  subject: string;
  onConfirm: () => void;
  /** Leaves out the bin, for actions that delete nothing. */
  words?: boolean;
}

/** Asks for a second press within three seconds instead of opening a dialog. */
export function ConfirmButton({
  label,
  subject,
  onConfirm,
  words,
}: ConfirmProps): ComponentChildren {
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!armed) return;
    const timer = setTimeout(() => setArmed(false), 3000);
    return () => clearTimeout(timer);
  }, [armed]);
  const press = (): void => {
    if (armed) onConfirm();
    setArmed(!armed);
  };
  if (!words) {
    return (
      <IconButton
        icon="trash"
        label={armed ? "Confirm" : label}
        subject={armed ? `${label} ${subject}` : subject}
        look={armed ? "danger" : "plain"}
        onClick={press}
      />
    );
  }
  return (
    <button
      type="button"
      className={armed ? "danger" : "plain"}
      aria-label={`${armed ? "Confirm: " : ""}${label} ${subject}`}
      onClick={press}
    >
      {armed ? "Confirm" : label}
    </button>
  );
}
