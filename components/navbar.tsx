"use client";

import * as React from "react";
import Link from "next/link";
import { Globe } from "lucide-react";
import { Lang, PILLARS, PillarId, PROFILE, UI_COPY } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type NavbarProps = {
  lang: Lang;
  onToggleLang: () => void;
  activePillar: PillarId | null;
  onOpenPillar: (id: PillarId) => void;
};

export function Navbar({
  lang,
  onToggleLang,
  activePillar,
  onOpenPillar,
}: NavbarProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 h-14 border-b border-white/[0.07] bg-[#090a08]/75 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-xs font-medium tracking-[0.22em] text-[#dff3f6] uppercase transition-colors hover:text-white"
        >
          <span className="h-2 w-2 rounded-full bg-[#62c8d4] shadow-[0_0_10px_#62c8d4] transition-transform group-hover:scale-125" />
          <span>{PROFILE.shortName}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {PILLARS.map((pillar) => {
            const isActive = activePillar === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => onOpenPillar(pillar.id)}
                className={cn(
                  "cursor-pointer rounded-full px-3 py-1.5 font-mono text-[11px] tracking-wider transition-all",
                  isActive
                    ? "bg-white/[0.08] text-white"
                    : "text-[#dff3f6]/60 hover:bg-white/[0.04] hover:text-[#dff3f6]"
                )}
              >
                <span
                  className="mr-1.5 opacity-80"
                  style={{ color: isActive ? pillar.accent : undefined }}
                >
                  {pillar.index}
                </span>
                {pillar.shortTitle[lang]}
              </button>
            );
          })}
          <span className="mx-1 h-3.5 w-px bg-white/10" aria-hidden="true" />
          <Link
            href="/demos"
            className="rounded-full border border-[#62c8d4]/30 bg-[#62c8d4]/10 px-3 py-1.5 font-mono text-[11px] tracking-wider text-[#dff3f6] transition-colors hover:border-[#62c8d4]/60 hover:bg-[#62c8d4]/20 hover:text-white"
          >
            {UI_COPY.nav.demos[lang]}
          </Link>
          <a
            href="#experience"
            className="rounded-full px-3 py-1.5 font-mono text-[11px] tracking-wider text-[#dff3f6]/60 transition-colors hover:bg-white/[0.04] hover:text-[#dff3f6]"
          >
            {UI_COPY.nav.experience[lang]}
          </a>
          <a
            href="#contact"
            className="rounded-full px-3 py-1.5 font-mono text-[11px] tracking-wider text-[#dff3f6]/60 transition-colors hover:bg-white/[0.04] hover:text-[#dff3f6]"
          >
            {UI_COPY.nav.contact[lang]}
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/demos"
            className="inline-flex items-center rounded-full border border-[#62c8d4]/35 bg-[#62c8d4]/12 px-2.5 py-1 font-mono text-[11px] font-medium tracking-wider text-[#dff3f6] transition-colors hover:border-[#62c8d4]/65 hover:bg-[#62c8d4]/22 hover:text-white md:hidden"
          >
            {lang === "vi" ? "Demo" : "Demos"}
          </Link>
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Toggle language"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[11px] font-medium tracking-wider text-[#dff3f6] transition-colors hover:border-[#62c8d4]/60 hover:bg-[#62c8d4]/10"
          >
            <Globe className="h-3.5 w-3.5 text-[#62c8d4]" />
            <span className={lang === "vi" ? "text-white" : "text-white/45"}>
              VI
            </span>
            <span className="text-white/30">/</span>
            <span className={lang === "en" ? "text-white" : "text-white/45"}>
              EN
            </span>
          </button>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-[#dff3f6]/75 transition-colors hover:border-white/30 hover:text-white"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}
