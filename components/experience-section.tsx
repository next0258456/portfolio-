"use client";

import * as React from "react";
import { EXPERIENCES, Lang, TECH_MATRIX, UI_COPY } from "@/data/portfolio";

export function ExperienceSection({ lang }: { lang: Lang }) {
  return (
    <section
      id="experience"
      className="border-t border-white/[0.07] bg-[#070908] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 font-mono text-[11px] tracking-[0.26em] text-[#62c8d4] uppercase">
            {UI_COPY.experienceSection.eyebrow[lang]}
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {UI_COPY.experienceSection.heading[lang]}
          </h2>
        </div>

        {/* Experience & Education Timeline */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[#62c8d4]/30 bg-[#62c8d4]/10 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-[#62c8d4] uppercase">
                    {exp.badge[lang]}
                  </span>
                  <span className="font-mono text-[11px] text-[#dff3f6]/50">
                    {exp.period[lang]}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-white">{exp.org}</h3>
                <p className="mt-1 text-xs font-medium text-[#62c8d4]/90">
                  {exp.role[lang]}
                </p>

                <p className="mt-3 text-xs leading-relaxed text-[#dff3f6]/75 sm:text-[13px]">
                  {exp.summary[lang]}
                </p>
              </div>

              <ul className="mt-4 space-y-2 border-t border-white/[0.07] pt-4">
                {exp.bullets[lang].map((b, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[#dff3f6]/68"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#62c8d4]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* 4-Pillar Tech Matrix */}
        <div className="mt-14">
          <p className="mb-5 font-mono text-[11px] tracking-[0.22em] text-[#dff3f6]/60 uppercase">
            {UI_COPY.experienceSection.stackHeading[lang]}
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TECH_MATRIX.map((col) => (
              <div
                key={col.pillarId}
                className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4"
              >
                <div
                  className="mb-3 font-mono text-xs font-semibold tracking-wider"
                  style={{ color: col.accent }}
                >
                  {col.label[lang]}
                </div>
                <ul className="space-y-1.5">
                  {col.items.map((item) => (
                    <li
                      key={item}
                      className="font-mono text-xs text-[#dff3f6]/75"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
