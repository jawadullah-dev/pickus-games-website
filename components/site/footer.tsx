import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-brand-950 text-white">
      <div className="mx-auto flex w-[min(1180px,calc(100%-32px))] flex-col items-start justify-between gap-10 py-14 md:flex-row">
        <div>
          <Link
            className="inline-flex items-center gap-3 font-black tracking-[-0.04em] text-white"
            href="/"
          >
            <Image
              className="rounded-2xl shadow-glow"
              src="/pickus-logo.svg"
              alt="Pickus Games logo"
              width={52}
              height={52}
            />
            <span className="text-2xl">Pickus Games</span>
          </Link>
          <p className="mt-5 max-w-md leading-7 text-slate-300">
            Mobile game development and publishing support for studios ready to
            grow worldwide.
          </p>
        </div>
        <nav className="flex flex-col gap-4 text-sm font-black uppercase tracking-[0.14em] text-slate-300 sm:flex-row">
          <Link className="transition-colors hover:text-white" href="/">
            Home
          </Link>
          <Link className="transition-colors hover:text-white" href="/games">
            Games
          </Link>
          <Link className="transition-colors hover:text-white" href="/contact">
            Contact
          </Link>
        </nav>
      </div>
      <div className="border-t border-white/10 px-4 py-6 text-center text-sm text-slate-400">
        © Pickus Games 2026. All rights reserved.
      </div>
    </footer>
  );
}
