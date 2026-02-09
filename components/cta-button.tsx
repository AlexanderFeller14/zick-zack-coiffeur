import Link from "next/link";
import type { ReactNode } from "react";

type CtaButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export function CtaButton({ href, children, variant = "primary" }: CtaButtonProps) {
  const classes =
    variant === "primary"
      ? "bg-gradient-to-r from-[#a36d3d] to-[#c79562] text-white hover:from-[#8f5c31] hover:to-[#b6814e]"
      : "bg-white/60 text-[#2c2019] border border-[#2c2019]/20 hover:bg-white/85";

  return (
    <Link
      href={href}
      className={`focus-ring inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 ${classes}`}
    >
      {children}
    </Link>
  );
}
