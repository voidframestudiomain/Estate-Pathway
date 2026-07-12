"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || "Prime Estates";

const NAV = [
  { href: "/properties", label: "Buy" },
  { href: "/properties?type=rent", label: "Rent" },
  { href: "/agents", label: "Agents" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const overHero = pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = !overHero || scrolled;
  const [word1, ...rest] = SITE_NAME.split(" ");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        solid
          ? "border-b hairline bg-[--bg]/90 text-[--ink] backdrop-blur-md"
          : "bg-transparent text-white"
      }`}
    >
      <div className="mx-auto flex max-w-[1600px] items-start justify-between px-5 py-4 sm:px-10">
        {/* Stacked wordmark */}
        <Link href="/" className="text-[13px] font-medium leading-tight">
          {word1}
          <br />
          {rest.join(" ") || "Estates"}
          <br />
          <span className={solid ? "text-neutral-400" : "text-white/60"}>
            Advisory
          </span>
        </Link>

        {/* Inline comma nav */}
        <nav className="pt-0.5 text-[13px]">
          {NAV.map((item, i) => (
            <span key={item.label}>
              <Link href={item.href} className="link-sweep">
                {item.label}
              </Link>
              {i < NAV.length - 1 && (
                <span className={solid ? "text-neutral-400" : "text-white/50"}>
                  ,&nbsp;&nbsp;
                </span>
              )}
            </span>
          ))}
        </nav>
      </div>
    </header>
  );
}
