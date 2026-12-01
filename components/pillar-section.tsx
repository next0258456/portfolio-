"use client";

import * as React from "react";
import {
  ArrowUpRight,
  Bot,
  Database,
  Landmark,
  LineChart,
  Layers,
} from "lucide-react";
import { Lang, PILLARS, PillarData, PillarId, UI_COPY } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type PillarSectionProps = {
  lang: Lang;
  activePillar: PillarId;
  onSelectPillar: (id: PillarId) => void;
};

const PILLAR_ICONS: Record<PillarId, React.ElementType> = {
  finance: Landmark,
  model: LineChart,
  data: Database,
  ai: Bot,
};

export function PillarSection({
  lang,
  activePillar,
  onSelectPillar,
}: PillarSectionProps) {
  const [showAllMode, setShowAllMode] = React.useState(false);

  const selectedPillar =
    PILLARS.find((p) => p.id === activePillar) ?? PILLARS[0];

  const handleCardClick = (id: PillarId) => {
    setShowAllMode(false);
    onSelectPillar(id);
  };

  return (
    <section
      id="pillars"
      className="relative border-t border-white/[0.07] bg-[#090a08] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-[11px] tracking-[0.26em] text-[#62c8d4] uppercase">
              {UI_COPY.pillarsSection.eyebrow[lang]}
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {UI_COPY.pillarsSection.heading[lang]}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#dff3f6]/70 sm:text-base">
              {UI_COPY.pillarsSection.subheading[lang]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAllMode((v) => !v)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all",
                showAllMode
                  ? "border-[#62c8d4]/60 bg-[#62c8d4]/15 text-white"
                  : "border-white/12 bg-white/[0.03] text-[#dff3f6]/75 hover:border-white/25 hover:text-white"
              )}
            >
              <Layers className="h-3.5 w-3.5" />
              {UI_COPY.pillarsSection.showAll[lang]}
            </button>
          </div>
        </div>

        {/* 4-Column Pillar Selector Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id];
            const isSelected = !showAllMode && activePillar === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => handleCardClick(pillar.id)}
                className={cn(
                  "group relative flex cursor-pointer flex-col justify-between rounded-xl border p-5 text-left transition-all duration-200",
                  isSelected
                    ? "bg-white/[0.05] shadow-[0_18px_45px_-20px_rgba(0,0,0,0.8)]"
                    : "border-white/[0.08] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
                )}
                style={{
                  borderColor: isSelected ? pillar.accentBorder : undefined,
                  boxShadow: isSelected
                    ? `0 0 0 1px ${pillar.accentBorder}, 0 20px 50px -24px ${pillar.accent}`
                    : undefined,
                }}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span
                      className="font-mono text-xs font-semibold tracking-[0.2em]"
                      style={{ color: pillar.accent }}
                    >
                      {pillar.index}
                    </span>
                    <div
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 transition-transform group-hover:scale-105"
                      style={{ backgroundColor: pillar.accentSoft }}
                    >
                      <Icon
                        className="h-4 w-4"
                        style={{ color: pillar.accent }}
                      />
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold tracking-tight text-white">
                    {pillar.title[lang]}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#dff3f6]/68">
                    {pillar.tagline[lang]}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/[0.07] pt-3.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span
                      className="font-mono text-base font-bold"
                      style={{ color: pillar.accent }}
                    >
                      {pillar.topMetric.value}
                    </span>
                    <span className="truncate text-[11px] text-[#dff3f6]/55">
                      {pillar.topMetric.label[lang]}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Dossier Deep-Dive View */}
        {showAllMode ? (
          <div className="mt-10 space-y-8">
            {PILLARS.map((pillar) => (
              <PillarDossier key={pillar.id} pillar={pillar} lang={lang} />
            ))}
          </div>
        ) : (
          <div className="mt-8">
            <PillarDossier pillar={selectedPillar} lang={lang} />
          </div>
        )}
      </div>
    </section>
  );
}

function PillarDossier({ pillar, lang }: { pillar: PillarData; lang: Lang }) {
  const Icon = PILLAR_ICONS[pillar.id];

  return (
    <div
      className="rounded-2xl border bg-[#0d100f]/90 p-6 sm:p-8"
      style={{
        borderColor: pillar.accentBorder,
        backgroundImage: `radial-gradient(60% 45% at 100% 0%, ${pillar.accentSoft}, transparent 70%)`,
      }}
    >
      {/* Dossier Header */}
      <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-start">
        <div className="max-w-2xl">
          <div className="mb-3 flex items-center gap-2.5">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wider uppercase"
              style={{
                backgroundColor: pillar.accentSoft,
                color: pillar.accent,
                border: `1px solid ${pillar.accentBorder}`,
              }}
            >
              <Icon className="h-3 w-3" />
              {pillar.sheetCode}
            </span>
            <span className="font-mono text-xs text-[#dff3f6]/55">
              {pillar.sheetDetail[lang]}
            </span>
          </div>

          <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {pillar.title[lang]}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#dff3f6]/80 sm:text-[15px]">
            {pillar.thesis[lang]}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {pillar.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#dff3f6]/75"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* 3 Key Metrics */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:w-[420px] lg:grid-cols-1 xl:w-[460px] xl:grid-cols-3">
          {pillar.metrics.map((metric, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-white/[0.08] bg-black/35 p-3.5"
            >
              <div
                className="font-mono text-lg font-bold tracking-tight"
                style={{ color: pillar.accent }}
              >
                {metric.value}
              </div>
              <div className="mt-1 text-xs font-medium text-white/90">
                {metric.label[lang]}
              </div>
              <div className="mt-0.5 text-[11px] text-[#dff3f6]/50">
                {metric.note[lang]}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Projects */}
      <div className="mt-6">
        <p className="mb-4 font-mono text-[11px] tracking-[0.22em] text-[#dff3f6]/55 uppercase">
          {UI_COPY.pillarsSection.selectedProjects[lang]}
        </p>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {pillar.projects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 transition-colors hover:border-white/20"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="text-base font-semibold text-white">
                      {project.title}
                    </h4>
                    <p
                      className="mt-1 text-xs font-medium"
                      style={{ color: pillar.accent }}
                    >
                      {project.subtitle[lang]}
                    </p>
                  </div>
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-[#dff3f6]/80 transition-colors hover:border-white/30 hover:text-white"
                      title={UI_COPY.pillarsSection.viewRepo[lang]}
                    >
                      <span>Repo</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ) : null}
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#dff3f6]/75 sm:text-[13px]">
                  {project.description[lang]}
                </p>

                <ul className="mt-3.5 space-y-1.5">
                  {project.highlights[lang].map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#dff3f6]/70"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: pillar.accent }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-3.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-[#dff3f6]/65"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
