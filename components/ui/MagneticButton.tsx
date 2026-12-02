"use client";

import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { useMagnetic } from "@/hooks/useMagnetic";
import { TransitionLink } from "@/components/motion/TransitionProvider";
import { cn } from "@/lib/utils";

type BaseProps = {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
  strength?: number;
};

type LinkProps = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className"> & {
    href: string;
    asLink?: true;
    download?: boolean | string;
    transitionLabel?: string;
    transitionIndex?: string;
  };

type ButtonProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
    href?: undefined;
    asLink?: false;
  };

export function MagneticButton(props: LinkProps | ButtonProps) {
  const {
    children,
    className,
    variant = "primary",
    strength = 0.22,
    ...rest
  } = props;
  const ref = useMagnetic<HTMLElement>(strength);

  const variantStyles =
    variant === "primary"
      ? "bg-[var(--surface-accent)] text-[var(--ink)] border border-[var(--surface-accent)] hover:opacity-92"
      : variant === "secondary"
        ? "bg-[var(--surface-bg)]/80 text-[var(--surface-fg)] border border-[var(--surface-border)] hover:border-[var(--surface-accent)] hover:text-[var(--surface-accent)]"
        : "bg-transparent text-[var(--surface-fg)] hover:text-[var(--surface-accent)]";

  const sharedClass = cn(
    "group inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2 rounded-[3px] font-mono-tabular text-xs sm:text-sm font-medium tracking-tight transition-[colors,transform,opacity] duration-150 active:scale-[0.98] active:opacity-85 cursor-pointer select-none",
    variantStyles,
    className
  );

  const bracketColor =
    variant === "primary"
      ? "text-[var(--ink)]/70"
      : "text-[var(--surface-accent)]";

  const wrappedChildren = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "transition-transform duration-150 group-hover:-translate-x-0.5",
          bracketColor
        )}
      >
        [
      </span>
      <span className="inline-flex items-center gap-2">{children}</span>
      <span
        aria-hidden="true"
        className={cn(
          "transition-transform duration-150 group-hover:translate-x-0.5",
          bracketColor
        )}
      >
        ]
      </span>
    </>
  );

  if ("href" in props && props.href) {
    const {
      href,
      download,
      transitionLabel,
      transitionIndex,
      ...anchorRest
    } = rest as Omit<LinkProps, keyof BaseProps>;
    delete (anchorRest as { asLink?: unknown }).asLink;

    if (download || href.startsWith("http") || href.startsWith("mailto:") || href.endsWith(".pdf")) {
      return (
        <a
          ref={ref as React.RefObject<HTMLAnchorElement>}
          href={href}
          download={download}
          className={sharedClass}
          data-cursor="link"
          {...anchorRest}
        >
          {wrappedChildren}
        </a>
      );
    }

    return (
      <TransitionLink
        href={href}
        transitionLabel={transitionLabel}
        transitionIndex={transitionIndex}
        className={sharedClass}
        data-cursor="link"
        {...anchorRest}
      >
        <span ref={ref as React.RefObject<HTMLSpanElement>} className="inline-flex items-center gap-2">
          {wrappedChildren}
        </span>
      </TransitionLink>
    );
  }

  const buttonRest = rest as Omit<ButtonProps, keyof BaseProps>;
  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={buttonRest.type ?? "button"}
      className={sharedClass}
      data-cursor="link"
      {...buttonRest}
    >
      {wrappedChildren}
    </button>
  );
}
