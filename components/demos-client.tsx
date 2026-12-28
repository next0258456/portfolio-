"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe, ShieldCheck } from "lucide-react";
import { APPLIED_DEMOS, Lang, PROFILE } from "@/data/portfolio";
import { ContactFooter } from "@/components/contact-footer";
import { trackEvent } from "@/lib/analytics";

export function DemosClient() {
  const [lang, setLang] = React.useState<Lang>("vi");

  const handleToggleLang = () => {
    setLang((prev) => {
      const next = prev === "vi" ? "en" : "vi";
      trackEvent("lang_toggle", { lang: next, page: "demos" });
      return next;
    });
  };

  return (
    <div id="top" className="min-h-screen bg-[#090a08] text-[#dff3f6]">
      <header className="fixed inset-x-0 top-0 z-50 h-14 border-b border-white/[0.07] bg-[#090a08]/80 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="group flex items-center gap-2.5 text-xs font-medium tracking-[0.22em] text-[#dff3f6] uppercase transition-colors hover:text-white"
          >
            <span className="h-2 w-2 rounded-full bg-[#62c8d4] shadow-[0_0_10px_#62c8d4] transition-transform group-hover:scale-125" />
            <span>{PROFILE.shortName}</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleLang}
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
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 fill-current"
                aria-hidden="true"
              >
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
              </svg>
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pt-24 pb-16 sm:px-6 sm:pt-28">
        <div className="mb-10 max-w-2xl sm:mb-12">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#62c8d4]/30 bg-[#62c8d4]/10 px-3 py-1 font-mono text-[10px] tracking-[0.22em] text-[#62c8d4] uppercase">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>
              {lang === "vi"
                ? "SẢN PHẨM THỰC CHIẾN · DÀNH CHO DOANH NGHIỆP"
                : "APPLIED AI SYSTEMS · ENTERPRISE READY"}
            </span>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {lang === "vi"
              ? "3 bài toán AI & tự động hóa ứng dụng ngay"
              : "3 Practical AI & Automation Systems"}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#dff3f6]/75 sm:text-base">
            {lang === "vi"
              ? "Tóm tắt gọn dễ xem trên điện thoại: không thuật ngữ rườm rà, tập trung vào 3 nhu cầu sát sườn nhất của doanh nghiệp Việt — Bán hàng/CSKH, Kế toán – Thuế và Hành chính Nhân sự."
              : "Built for fast review on mobile: zero jargon, focused on three everyday Vietnamese business needs — Sales/CSKH, Accounting/Tax, and HR/Admin cost safety."}
          </p>
        </div>

        <div className="space-y-6">
          {APPLIED_DEMOS.map((demo) => (
            <article
              key={demo.id}
              className="rounded-2xl border border-white/[0.09] bg-white/[0.025] p-5 sm:p-7"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="max-w-2xl">
                  <div className="mb-2.5 flex flex-wrap items-center gap-2">
                    <span
                      className="rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-wider uppercase"
                      style={{
                        color: demo.accent,
                        backgroundColor: demo.accentSoft,
                        borderColor: demo.accentBorder,
                      }}
                    >
                      {demo.code} · {demo.domain[lang]}
                    </span>
                  </div>
                  <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    {demo.title[lang]}
                  </h2>
                  <p
                    className="mt-1 text-xs font-medium sm:text-sm"
                    style={{ color: demo.accent }}
                  >
                    {demo.subtitle[lang]}
                  </p>
                </div>

                <div className="flex shrink-0 gap-2.5 sm:flex-col sm:items-end">
                  {demo.metrics.map((m) => (
                    <div
                      key={m.value}
                      className="rounded-xl border border-white/[0.08] bg-black/30 px-3.5 py-2 text-left sm:min-w-[148px] sm:text-right"
                    >
                      <div className="font-mono text-sm font-semibold text-white sm:text-base">
                        {m.value}
                      </div>
                      <div className="text-[11px] text-[#dff3f6]/55">
                        {m.label[lang]}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#dff3f6]/50 uppercase">
                  {lang === "vi" ? "Bài toán thực tế" : "Problem solved"}
                </span>
                <p className="mt-1 text-xs leading-relaxed text-[#dff3f6]/85 sm:text-sm">
                  {demo.problem[lang]}
                </p>
              </div>

              <ul className="mt-4 space-y-2.5">
                {demo.howItWorks[lang].map((line, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[#dff3f6]/75 sm:text-sm"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: demo.accent }}
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-col justify-between gap-3 border-t border-white/[0.07] pt-4 sm:flex-row sm:items-center">
                <div className="flex flex-wrap gap-1.5">
                  {demo.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-[#dff3f6]/65"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {demo.repoUrl ? (
                  <a
                    href={demo.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[#dff3f6] transition-colors hover:border-[#62c8d4]/60 hover:text-white"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : null}
              </div>

              <p className="mt-3 text-[11px] italic text-[#dff3f6]/50">
                {demo.statusNote[lang]}
              </p>
            </article>
          ))}
        </div>

        {/* Link back to full 4-pillar architecture dossier */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#62c8d4]/25 bg-[#62c8d4]/[0.06] p-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[10px] tracking-[0.22em] text-[#62c8d4] uppercase">
              {lang === "vi" ? "MỞ RỘNG KỸ THUẬT" : "TECHNICAL DEEP DIVE"}
            </p>
            <p className="mt-1 text-sm font-medium text-white sm:text-base">
              {lang === "vi"
                ? "Dành cho đội ngũ Kỹ thuật: Xem đầy đủ Hồ sơ Kiến trúc 4 trụ cột"
                : "For Technical Teams: View Full 4-Pillar Systems Dossier"}
            </p>
            <p className="mt-0.5 text-xs text-[#dff3f6]/65">
              {lang === "vi"
                ? "Tài chính định lượng · Mô hình & Mô phỏng · Dữ liệu Lakehouse · Hệ thống AI"
                : "Quant Finance · Modeling & Simulation · Data Lakehouse · AI Systems"}
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#62c8d4]/50 bg-[#62c8d4]/15 px-4 py-2.5 font-mono text-xs font-medium text-white transition-colors hover:bg-[#62c8d4]/25"
          >
            <span>
              {lang === "vi" ? "Xem Hồ sơ 4 trụ cột" : "Open 4-Pillar Dossier"}
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </main>

      <ContactFooter lang={lang} />
    </div>
  );
}
