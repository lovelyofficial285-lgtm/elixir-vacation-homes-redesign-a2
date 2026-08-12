"use client";

import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";

type CTAButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost-light" | "ghost-dark";
  className?: string;
  arrow?: boolean;
};

/**
 * Editorial luxury button.
 * primary: solid obsidian fill, champagne hover outline
 * secondary: thin border, fills on hover
 * ghost-light / ghost-dark: underline-animated text link for light/dark backgrounds
 */
export default function CTAButton({
  href,
  children,
  variant = "primary",
  className = "",
  arrow = true,
}: CTAButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function handleMove(e: React.MouseEvent<HTMLAnchorElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setOffset({ x: x * 0.25, y: y * 0.35 });
  }

  function handleLeave() {
    setOffset({ x: 0, y: 0 });
  }

  if (variant === "ghost-light" || variant === "ghost-dark") {
    const color = variant === "ghost-light" ? "text-ivory" : "text-obsidian";
    return (
      <Link
        href={href}
        className={`group relative inline-flex w-fit items-center gap-2 text-[13px] font-medium uppercase tracking-[0.18em] ${color} ${className}`}
        data-cursor="link"
      >
        <span className="relative">
          {children}
          <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-100 bg-current transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-x-0" />
          <span className="absolute -bottom-1 right-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-x-100" />
        </span>
      </Link>
    );
  }

  const base =
    variant === "primary"
      ? "border border-obsidian text-obsidian hover:text-ivory"
      : "border border-ivory/40 text-ivory hover:text-obsidian";

  return (
    <Link
      ref={ref}
      href={href}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      data-cursor="link"
      className={`group relative inline-flex w-fit items-center overflow-hidden px-8 py-4 text-[13px] font-medium uppercase tracking-[0.18em] transition-colors duration-500 ${base} ${className}`}
      style={{
        transform: `translate(${offset.x}px, ${offset.y}px)`,
        transition: offset.x === 0 && offset.y === 0 ? "transform 0.5s cubic-bezier(0.16,1,0.3,1), color 0.5s" : "transform 0.15s ease-out, color 0.5s",
      }}
    >
      <span
        className={`absolute inset-0 -z-10 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-y-100 ${
          variant === "primary" ? "bg-obsidian" : "bg-ivory"
        }`}
      />
      <span className="relative flex items-center gap-2.5">
        {children}
        {arrow && (
          <span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5">
            →
          </span>
        )}
      </span>
    </Link>
  );
}
