import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Label({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "font-mono text-[11px] uppercase tracking-[0.16em] text-mute",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Button({
  children,
  variant = "primary",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" | "quiet" }) {
  return (
    <button
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-sm px-5 text-[15px] font-medium transition-colors duration-150",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        "disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" && "bg-ink text-paper hover:bg-accent",
        variant === "ghost" && "border border-rule text-ink hover:border-ink hover:bg-paper-deep",
        variant === "quiet" && "text-mute underline decoration-rule underline-offset-4 hover:text-ink",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function AnchorButton({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-sm px-5 text-[15px] font-medium transition-colors duration-150",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        variant === "primary" && "bg-ink text-paper hover:bg-accent",
        variant === "ghost" && "border border-rule text-ink hover:border-ink hover:bg-paper-deep",
        className,
      )}
    >
      {children}
    </Link>
  );
}

export function SectionHeading({
  number,
  label,
  title,
  children,
}: {
  number: string;
  label: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="border-b border-rule pb-6">
      <div className="flex items-baseline gap-4">
        <span className="font-display text-[56px] leading-none text-accent tabular-nums">{number}</span>
        <div>
          <Label>{label}</Label>
          <h2 className="mt-1 font-display text-[clamp(26px,3.4vw,38px)] leading-tight tracking-[-0.01em]">
            {title}
          </h2>
        </div>
      </div>
      {children ? <div className="mt-5 max-w-[68ch] text-[17px] leading-relaxed text-ink-soft">{children}</div> : null}
    </div>
  );
}

export function Hairline({ className }: { className?: string }) {
  return <hr className={cn("border-0 border-t border-rule", className)} />;
}