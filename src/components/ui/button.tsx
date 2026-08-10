import { ArrowUpRight } from "lucide-react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-[var(--radius-sm)] text-[0.9375rem] font-semibold tracking-[-0.01em] transition-colors duration-200 ease-[var(--ease-micro)] focus-visible:outline-2 focus-visible:outline-pigment disabled:pointer-events-none disabled:opacity-50";

const variants = {
  primary: "bg-pigment text-paper hover:bg-pigment-dark px-6 py-3.5",
  secondary: "bg-ink text-paper hover:bg-ink-soft px-6 py-3.5",
  outline: "border border-ink/50 text-ink hover:border-ink px-6 py-3.5",
  "outline-light": "border border-white/40 text-white hover:border-white px-6 py-3.5",
  "outline-pigment-light": "border border-[#8dbb92] text-[#b5d0b7] hover:bg-[#8dbb92]/10 hover:border-[#b5d0b7] px-6 py-3.5",
  ghost: "text-ink underline-offset-4 hover:underline px-0 py-0",
  "ghost-light": "text-white underline-offset-4 hover:underline px-0 py-0",
};

type Variant = keyof typeof variants;

type CommonProps = {
  children: ReactNode;
  className?: string;
  variant?: Variant;
  withArrow?: boolean;
};

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

function ArrowIcon() {
  return (
    <ArrowUpRight
      aria-hidden
      className="size-4 shrink-0 transition-transform duration-200 ease-[var(--ease-micro)] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
    />
  );
}

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { children, className, variant = "primary", withArrow = false, ...rest } = props;
  const classes = cn(base, variants[variant], className);

  if ("href" in rest && rest.href) {
    const { href, ...anchorRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
    return (
      <a href={href} className={classes} {...anchorRest}>
        {children}
        {withArrow ? <ArrowIcon /> : null}
      </a>
    );
  }

  const buttonRest = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button className={classes} {...buttonRest}>
      {children}
      {withArrow ? <ArrowIcon /> : null}
    </button>
  );
}
