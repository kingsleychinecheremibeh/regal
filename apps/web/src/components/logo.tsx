"use client";

import Link from "next/link";
import { useBrand } from "./brand-context";

/** Monogram on the brand lime with the gold accent dot: "R" or "X" per site. */
export function LogoMark({ size = 32 }: { size?: number }) {
  const { key } = useBrand();
  if (key === "turboxglobal")
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#C7F000" />
        <path
          d="M9 9l14 14M23 9L9 23"
          stroke="#0B1533"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <circle cx="16" cy="16" r="2.6" fill="#E8B547" />
      </svg>
    );
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#C7F000" />
      <path
        d="M11 24V8h6.5a4.75 4.75 0 0 1 0 9.5H11M16.5 17.5L22 24"
        fill="none"
        stroke="#0B1533"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="23.5" cy="9.5" r="2.2" fill="#E8B547" />
    </svg>
  );
}

export function Logo({
  href = "/",
  size = 32,
  className = "logo",
}: {
  href?: string;
  size?: number;
  className?: string;
}) {
  const { key, name } = useBrand();
  return (
    <Link className={className} href={href} aria-label={`${name} home`}>
      <LogoMark size={size} />
      {key === "turboxglobal" ? (
        <span>
          Turbo<b>X</b>Global
        </span>
      ) : (
        <span>
          Regval<b>vest</b>
        </span>
      )}
    </Link>
  );
}
