"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/games", label: "Games" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);

    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-all duration-300",
        scrolled
          ? "border-brand-100 bg-white/90 shadow-lg backdrop-blur-md"
          : "border-transparent bg-white/75 backdrop-blur-md",
      )}
    >
      <nav
        className="mx-auto flex min-h-20 w-[min(1180px,calc(100%-32px))] items-center justify-between gap-5"
        aria-label="Primary navigation"
      >
        <Link
          className="inline-flex items-center gap-3 font-black tracking-[-0.04em] text-brand-950"
          href="/"
        >
          <Image
            className="rounded-2xl shadow-glow"
            src="/pickus-logo.svg"
            alt="Pickus Games logo"
            width={52}
            height={52}
            priority
          />
          <span className="text-xl sm:text-2xl">Pickus Games</span>
        </Link>

        <div className="hidden items-center gap-2 lg:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                className="group relative rounded-full px-4 py-3 text-xs font-black uppercase tracking-[0.14em] text-slate-700 transition-colors hover:text-brand-600"
                key={item.href}
                href={item.href}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute inset-x-4 -bottom-0.5 h-0.5 origin-left rounded-full bg-brand-600 transition-transform",
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                  )}
                />
              </Link>
            );
          })}
          <Button asChild className="ml-3">
            <Link href="/contact">Publish With Us</Link>
          </Button>
        </div>

        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-100 bg-white text-brand-950 shadow-sm lg:hidden"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="border-t border-brand-100 bg-white/95 px-4 pb-5 pt-3 backdrop-blur-md lg:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="mx-auto grid w-[min(1180px,100%)] gap-2">
              {navItems.map((item) => {
                const active = pathname === item.href;

                return (
                  <Link
                    className={cn(
                      "rounded-2xl px-4 py-3 text-sm font-black uppercase tracking-[0.14em]",
                      active
                        ? "bg-brand-50 text-brand-600"
                        : "text-slate-700 hover:bg-brand-50 hover:text-brand-600",
                    )}
                    key={item.href}
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Button asChild className="mt-2 w-full">
                <Link href="/contact">Publish With Us</Link>
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
