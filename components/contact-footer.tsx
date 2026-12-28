"use client";

import * as React from "react";
import { Check, Copy, Mail, MapPin } from "lucide-react";
import { Lang, PROFILE, UI_COPY } from "@/data/portfolio";
import { trackEvent } from "@/lib/analytics";

export function ContactFooter({ lang }: { lang: Lang }) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    trackEvent("email_copy", { lang });
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="border-t border-white/[0.08] bg-[#090a08] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-8 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="mb-2 font-mono text-[11px] tracking-[0.26em] text-[#62c8d4] uppercase">
              {UI_COPY.footer.eyebrow[lang]}
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {UI_COPY.footer.heading[lang]}
            </h2>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[#dff3f6]/65">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#62c8d4]" />
                {PROFILE.location[lang]}
              </span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 font-mono transition-colors hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-[#62c8d4]" />
                {PROFILE.email}
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#62c8d4]/45 bg-[#62c8d4]/15 px-4 py-2.5 font-mono text-xs font-medium text-white transition-colors hover:bg-[#62c8d4]/25"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#34d399]" />
                  {UI_COPY.footer.copied[lang]}
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#62c8d4]" />
                  {UI_COPY.footer.copyEmail[lang]}
                </>
              )}
            </button>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 font-mono text-xs font-medium text-[#dff3f6] transition-colors hover:border-white/30 hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
              </svg>
              {PROFILE.githubHandle}
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/[0.06] pt-6 font-mono text-[11px] text-[#dff3f6]/45 sm:flex-row sm:items-center">
          <span>
            © 2026 {PROFILE.name}
          </span>
          <span>{UI_COPY.footer.rights[lang]}</span>
        </div>
      </div>
    </footer>
  );
}
