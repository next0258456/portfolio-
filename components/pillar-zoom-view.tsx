"use client";

import * as React from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Database,
  Globe,
  Landmark,
  LineChart,
} from "lucide-react";
import {
  Lang,
  PILLARS,
  PillarData,
  PillarId,
  UI_COPY,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";

export type ZoomOrigin = {
  rect: DOMRect;
  rotation: number;
};

type PillarZoomViewProps = {
  pillar: PillarData | null;
  origin: ZoomOrigin | null;
  lang: Lang;
  onToggleLang: () => void;
  onClose: (scrollTarget?: "experience" | "contact") => void;
  onSelectPillar: (id: PillarId) => void;
};

const PILLAR_ICONS: Record<PillarId, React.ElementType> = {
  finance: Landmark,
  model: LineChart,
  data: Database,
  ai: Bot,
};

export function PillarZoomView({
  pillar,
  origin,
  lang,
  onToggleLang,
  onClose,
  onSelectPillar,
}: PillarZoomViewProps) {
  if (!pillar) return null;

  return (
    <PillarZoomContent
      pillar={pillar}
      origin={origin}
      lang={lang}
      onToggleLang={onToggleLang}
      onClose={onClose}
      onSelectPillar={onSelectPillar}
    />
  );
}

function flipTransform(from: DOMRect, to: DOMRect, rotationDeg: number): string {
  const fromCx = from.left + from.width / 2;
  const fromCy = from.top + from.height / 2;
  const toCx = to.left + to.width / 2;
  const toCy = to.top + to.height / 2;
  const dx = fromCx - toCx;
  const dy = fromCy - toCy;
  const sx = from.width / Math.max(to.width, 1);
  const sy = from.height / Math.max(to.height, 1);
  return `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)}) rotate(${rotationDeg.toFixed(2)}deg)`;
}

function PillarZoomContent({
  pillar,
  origin,
  lang,
  onToggleLang,
  onClose,
  onSelectPillar,
}: {
  pillar: PillarData;
  origin: ZoomOrigin | null;
  lang: Lang;
  onToggleLang: () => void;
  onClose: (scrollTarget?: "experience" | "contact") => void;
  onSelectPillar: (id: PillarId) => void;
}) {
  const initialOriginRef = React.useRef<ZoomOrigin | null>(origin);
  const hasOrigin = Boolean(origin);

  const [entered, setEntered] = React.useState(false);
  const [posterSettled, setPosterSettled] = React.useState(!origin);
  const [flyingMounted, setFlyingMounted] = React.useState(Boolean(origin));
  const [closing, setClosing] = React.useState(false);
  const [flyingOut, setFlyingOut] = React.useState(false);

  const scrollContainerRef = React.useRef<HTMLDivElement | null>(null);
  const targetPosterRef = React.useRef<HTMLDivElement | null>(null);
  const posterTiltRef = React.useRef<HTMLDivElement | null>(null);
  const sheenRef = React.useRef<HTMLDivElement | null>(null);
  const flyingCardRef = React.useRef<HTMLDivElement | null>(null);
  const timersRef = React.useRef<number[]>([]);
  const rafsRef = React.useRef<number[]>([]);
  const tiltRef = React.useRef({
    mx: 0,
    my: 0,
    tx: 0,
    ty: 0,
    vx: 0,
    vy: 0,
    hover: 0,
    lift: 0,
    vl: 0,
    raf: 0,
    last: 0,
    reduced: false,
  });

  const scheduleTimer = React.useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const scheduleRaf = React.useCallback((fn: () => void) => {
    const id = requestAnimationFrame(fn);
    rafsRef.current.push(id);
    return id;
  }, []);

  const paintTilt = React.useCallback(() => {
    const t = tiltRef.current;
    const card = posterTiltRef.current;
    const sheen = sheenRef.current;
    if (!card) return;
    const scale = 1 + t.lift * 0.018;
    card.style.transform = `rotateX(${(-t.ty * 10).toFixed(3)}deg) rotateY(${(t.tx * 10).toFixed(3)}deg) scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1)`;
    if (sheen) {
      const lx = (50 + t.tx * 38).toFixed(1);
      const ly = (38 + t.ty * 34).toFixed(1);
      sheen.style.opacity = t.lift.toFixed(3);
      sheen.style.background = `radial-gradient(65% 50% at ${lx}% ${ly}%, rgba(226, 252, 255, 0.22), rgba(226, 252, 255, 0.05) 48%, transparent 72%)`;
    }
  }, []);

  const kickTilt = React.useCallback(() => {
    const t = tiltRef.current;
    if (t.raf) return;
    t.last = 0;
    const tick = () => {
      const now = performance.now();
      const dt = t.last ? Math.min(100, now - t.last) : 16;
      t.last = now;
      let still = true;
      if (t.reduced) {
        t.tx = t.ty = t.vx = t.vy = t.lift = t.vl = 0;
      } else {
        let left = dt / 1000;
        while (left > 1e-6) {
          const h = Math.min(left, 0.008);
          left -= h;
          t.vx += ((t.mx - t.tx) * 70 - t.vx * 11.5) * h;
          t.tx += t.vx * h;
          t.vy += ((t.my - t.ty) * 70 - t.vy * 11.5) * h;
          t.ty += t.vy * h;
          t.vl += ((t.hover - t.lift) * 140 - t.vl * 14) * h;
          t.lift += t.vl * h;
        }
        if (
          Math.abs(t.mx - t.tx) > 0.002 ||
          Math.abs(t.my - t.ty) > 0.002 ||
          Math.abs(t.vx) > 0.01 ||
          Math.abs(t.vy) > 0.01 ||
          Math.abs(t.hover - t.lift) > 0.003 ||
          Math.abs(t.vl) > 0.01
        ) {
          still = false;
        }
      }
      paintTilt();
      t.raf = still ? 0 : requestAnimationFrame(tick);
    };
    t.raf = requestAnimationFrame(tick);
  }, [paintTilt]);

  // Lock body scroll while zoomed in & clean up timers/RAFs on unmount
  React.useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timers = timersRef.current;
    const rafs = rafsRef.current;
    const tilt = tiltRef.current;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    tilt.reduced = mq.matches;
    const onMq = () => {
      tilt.reduced = mq.matches;
      kickTilt();
    };
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = prevOverflow;
      mq.removeEventListener("change", onMq);
      timers.forEach((id) => window.clearTimeout(id));
      rafs.forEach((id) => cancelAnimationFrame(id));
      cancelAnimationFrame(tilt.raf);
      tilt.raf = 0;
    };
  }, [kickTilt]);

  // Run pure GPU transform-only shared-element FLIP enter animation
  React.useLayoutEffect(() => {
    const orig = initialOriginRef.current;
    const posterEl = targetPosterRef.current;
    const flyEl = flyingCardRef.current;

    if (orig && posterEl && flyEl) {
      const targetRect = posterEl.getBoundingClientRect();
      flyEl.style.transition = "none";
      flyEl.style.left = `${targetRect.left}px`;
      flyEl.style.top = `${targetRect.top}px`;
      flyEl.style.width = `${targetRect.width}px`;
      flyEl.style.height = `${targetRect.height}px`;
      flyEl.style.transformOrigin = "center center";
      flyEl.style.transform = flipTransform(orig.rect, targetRect, orig.rotation);
      flyEl.style.opacity = "1";
      void flyEl.offsetWidth;

      let settled = false;
      const finishEnter = () => {
        if (settled) return;
        settled = true;
        flyEl.removeEventListener("transitionend", onEnd);
        setPosterSettled(true);
        // Unmount flying layer on next frame after real poster renders underneath
        scheduleRaf(() => {
          setFlyingMounted(false);
        });
      };

      const onEnd = (e: TransitionEvent) => {
        if (e.target === flyEl && e.propertyName === "transform") {
          finishEnter();
        }
      };

      flyEl.addEventListener("transitionend", onEnd);

      scheduleRaf(() => {
        setEntered(true);
        flyEl.style.transition =
          "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)";
        flyEl.style.transform =
          "translate3d(0px, 0px, 0) scale(1, 1) rotate(0deg)";
        scheduleTimer(finishEnter, 480);
      });

      return () => {
        flyEl.removeEventListener("transitionend", onEnd);
      };
    }

    scheduleRaf(() => {
      scheduleRaf(() => {
        setEntered(true);
      });
    });
  }, [scheduleRaf, scheduleTimer]);

  // Reset scroll to top when switching pillars inside the dialog
  React.useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [pillar.id]);

  const triggerClose = React.useCallback(
    (scrollTarget?: "experience" | "contact") => {
      if (closing) return;
      setClosing(true);

      // Reset any active spring tilt cleanly before measuring reverse FLIP coordinates
      const tilt = tiltRef.current;
      cancelAnimationFrame(tilt.raf);
      tilt.raf = 0;
      tilt.mx = tilt.my = tilt.tx = tilt.ty = tilt.vx = tilt.vy = tilt.hover = tilt.lift = tilt.vl = 0;
      if (posterTiltRef.current) {
        posterTiltRef.current.style.transform = "";
      }
      if (sheenRef.current) {
        sheenRef.current.style.opacity = "0";
      }

      const orig = origin;
      const posterEl = targetPosterRef.current;
      const targetRect = posterEl?.getBoundingClientRect();

      const canFlyBack =
        Boolean(orig) &&
        !scrollTarget &&
        Boolean(targetRect) &&
        targetRect!.bottom > 0 &&
        targetRect!.top < window.innerHeight;

      if (canFlyBack && orig && targetRect) {
        setFlyingMounted(true);
        setFlyingOut(true);
        setPosterSettled(false);
        setEntered(false);

        scheduleRaf(() => {
          const flyEl = flyingCardRef.current;
          if (!flyEl) {
            onClose();
            return;
          }
          flyEl.style.transition = "none";
          flyEl.style.left = `${targetRect.left}px`;
          flyEl.style.top = `${targetRect.top}px`;
          flyEl.style.width = `${targetRect.width}px`;
          flyEl.style.height = `${targetRect.height}px`;
          flyEl.style.transformOrigin = "center center";
          flyEl.style.transform =
            "translate3d(0px, 0px, 0) scale(1, 1) rotate(0deg)";
          flyEl.style.opacity = "1";
          void flyEl.offsetWidth;

          let finished = false;
          const finishExit = () => {
            if (finished) return;
            finished = true;
            flyEl.removeEventListener("transitionend", onEnd);
            onClose();
          };

          const onEnd = (e: TransitionEvent) => {
            if (e.target === flyEl && e.propertyName === "transform") {
              finishExit();
            }
          };

          flyEl.addEventListener("transitionend", onEnd);

          scheduleRaf(() => {
            flyEl.style.transition =
              "transform 340ms cubic-bezier(0.22, 1, 0.36, 1)";
            flyEl.style.transform = flipTransform(
              orig.rect,
              targetRect,
              orig.rotation
            );
            scheduleTimer(finishExit, 400);
          });
        });
      } else {
        setEntered(false);
        scheduleTimer(() => {
          onClose(scrollTarget);
        }, 240);
      }
    },
    [closing, onClose, origin, scheduleRaf, scheduleTimer]
  );

  // Escape closes the zoomed pillar view
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        triggerClose();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [triggerClose]);

  const currentIdx = PILLARS.findIndex((p) => p.id === pillar.id);
  const prevPillar = PILLARS[(currentIdx - 1 + PILLARS.length) % PILLARS.length];
  const nextPillar = PILLARS[(currentIdx + 1) % PILLARS.length];
  const Icon = PILLAR_ICONS[pillar.id];

  const showFlyingCard = flyingMounted || flyingOut;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={pillar.title[lang]}
      className="fixed inset-0 z-50 flex flex-col"
    >
      {/* Backdrop */}
      <div
        className={cn(
          "absolute inset-0 bg-[#090a08]/92 backdrop-blur-md transition-opacity duration-300",
          entered && !closing ? "opacity-100" : "opacity-0"
        )}
        aria-hidden="true"
      />

      {/* Pure GPU Shared-Element Flying Poster Artwork */}
      {showFlyingCard ? (
        <div
          ref={flyingCardRef}
          aria-hidden="true"
          className="pointer-events-none fixed z-[60] overflow-hidden rounded-lg will-change-transform"
          style={{
            boxShadow: `0 25px 60px -20px ${pillar.accent}`,
            opacity: 0,
          }}
        >
          <img
            src={pillar.sheetImage}
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
      ) : null}

      {/* Scrollable Pillar Page */}
      <div
        ref={scrollContainerRef}
        className="relative z-10 flex-1 overflow-y-auto"
      >
        {/* Sticky Top Bar */}
        <div
          className={cn(
            "sticky top-0 z-30 border-b border-white/[0.08] bg-[#090a08]/85 backdrop-blur-md transition-all duration-300",
            entered && !closing
              ? "translate-y-0 opacity-100"
              : "-translate-y-2 opacity-0"
          )}
        >
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
            <button
              type="button"
              onClick={() => triggerClose()}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-[#dff3f6] transition-colors hover:border-white/30 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{UI_COPY.pillarsSection.backToFolder[lang]}</span>
              <kbd className="hidden rounded border border-white/15 bg-white/[0.05] px-1.5 py-0.5 text-[10px] text-white/50 sm:inline-block">
                ESC
              </kbd>
            </button>

            {/* Quick-switch 4 Pillars */}
            <div className="hidden items-center gap-1 md:flex">
              {PILLARS.map((p) => {
                const active = p.id === pillar.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onSelectPillar(p.id)}
                    className={cn(
                      "cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] tracking-wider transition-all",
                      active
                        ? "bg-white/[0.1] text-white"
                        : "text-[#dff3f6]/55 hover:bg-white/[0.04] hover:text-[#dff3f6]"
                    )}
                    style={{
                      boxShadow: active
                        ? `inset 0 0 0 1px ${p.accentBorder}`
                        : undefined,
                    }}
                  >
                    <span
                      className="mr-1.5"
                      style={{ color: active ? p.accent : undefined }}
                    >
                      {p.index}
                    </span>
                    {p.shortTitle[lang]}
                  </button>
                );
              })}
            </div>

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
          </div>
        </div>

        {/* Mobile Quick-Switch Bar */}
        <div
          className={cn(
            "border-b border-white/[0.06] bg-[#090a08]/70 px-4 py-2 transition-opacity duration-300 md:hidden",
            entered && !closing ? "opacity-100" : "opacity-0"
          )}
        >
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {PILLARS.map((p) => {
              const active = p.id === pillar.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onSelectPillar(p.id)}
                  className={cn(
                    "shrink-0 cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] transition-all",
                    active
                      ? "bg-white/[0.1] text-white"
                      : "text-[#dff3f6]/55 hover:text-white"
                  )}
                  style={{
                    border: `1px solid ${active ? p.accentBorder : "rgba(255,255,255,0.08)"}`,
                  }}
                >
                  <span className="mr-1" style={{ color: p.accent }}>
                    {p.index}
                  </span>
                  {p.shortTitle[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Pillar Page Content */}
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          {/* Editorial Split Hero */}
          <div
            className="grid grid-cols-1 items-center gap-8 rounded-2xl border p-6 transition-all duration-300 sm:p-10 lg:grid-cols-12"
            style={{
              borderColor:
                entered && !closing ? pillar.accentBorder : "transparent",
              backgroundColor:
                entered && !closing
                  ? "rgba(13, 16, 15, 0.85)"
                  : "rgba(13, 16, 15, 0)",
              backgroundImage:
                entered && !closing
                  ? `radial-gradient(65% 55% at 100% 0%, ${pillar.accentSoft}, transparent 72%)`
                  : "none",
            }}
          >
            {/* Left: Framed 3:4 SVG Poster with Spring 3D Tilt & Glass Sheen */}
            <div className="lg:col-span-5" style={{ perspective: "1200px" }}>
              <div
                ref={posterTiltRef}
                onPointerMove={(e) => {
                  const t = tiltRef.current;
                  if (
                    e.pointerType !== "mouse" ||
                    t.reduced ||
                    !posterSettled ||
                    closing ||
                    flyingOut
                  ) {
                    return;
                  }
                  const r = e.currentTarget.getBoundingClientRect();
                  t.mx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
                  t.my = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
                  t.hover = 1;
                  kickTilt();
                }}
                onPointerLeave={() => {
                  const t = tiltRef.current;
                  t.mx = 0;
                  t.my = 0;
                  t.hover = 0;
                  kickTilt();
                }}
                className={cn(
                  "relative mx-auto aspect-[3/4] w-full max-w-[340px] rounded-xl border bg-[#060808] p-2.5 shadow-2xl transition-[border-color,box-shadow,opacity,background-color] duration-300 will-change-transform",
                  entered && !closing
                    ? "border-opacity-100 opacity-100"
                    : "border-transparent bg-transparent shadow-none"
                )}
                style={{
                  borderColor:
                    entered && !closing ? pillar.accentBorder : "transparent",
                  boxShadow:
                    entered && !closing
                      ? `0 25px 60px -25px ${pillar.accent}`
                      : "none",
                }}
              >
                {/* Exact inner artwork box matched 1:1 with .ffl-photo */}
                <div
                  ref={targetPosterRef}
                  className={cn(
                    "h-full w-full overflow-hidden rounded-lg",
                    !hasOrigin && "transition-all duration-300",
                    !hasOrigin && !(entered && !closing) && "scale-95 opacity-0"
                  )}
                  style={{
                    opacity: posterSettled && !flyingOut ? 1 : 0,
                  }}
                >
                  <img
                    src={pillar.sheetImage}
                    alt={pillar.title[lang]}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Specular glass sheen following pointer */}
                <div
                  ref={sheenRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-xl opacity-0"
                />
              </div>
            </div>

            {/* Right: Thesis, Tags & Metrics */}
            <div
              className={cn(
                "transition-all duration-300 ease-out lg:col-span-7",
                entered && !closing
                  ? "translate-y-0 opacity-100 delay-75"
                  : "translate-y-4 opacity-0"
              )}
            >
              <div className="mb-4 flex flex-wrap items-center gap-2.5">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold tracking-wider uppercase"
                  style={{
                    backgroundColor: pillar.accentSoft,
                    color: pillar.accent,
                    border: `1px solid ${pillar.accentBorder}`,
                  }}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {pillar.sheetCode}
                </span>
                <span className="font-mono text-xs text-[#dff3f6]/55">
                  {pillar.sheetDetail[lang]}
                </span>
              </div>

              <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                {pillar.title[lang]}
              </h1>
              <p
                className="mt-2 text-sm font-medium sm:text-base"
                style={{ color: pillar.accent }}
              >
                {pillar.tagline[lang]}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-[#dff3f6]/80 sm:text-base">
                {pillar.thesis[lang]}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {pillar.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-[#dff3f6]/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* 3 Key Metric Tiles */}
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {pillar.metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-white/[0.08] bg-black/40 p-4"
                  >
                    <div
                      className="font-mono text-xl font-bold tracking-tight"
                      style={{ color: pillar.accent }}
                    >
                      {metric.value}
                    </div>
                    <div className="mt-1 text-xs font-medium text-white/90">
                      {metric.label[lang]}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#dff3f6]/55">
                      {metric.note[lang]}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Selected Systems & Case Studies */}
          <div
            className={cn(
              "mt-12 transition-all duration-300 ease-out",
              entered && !closing
                ? "translate-y-0 opacity-100 delay-100"
                : "translate-y-5 opacity-0"
            )}
          >
            <p className="mb-5 font-mono text-[11px] tracking-[0.24em] text-[#dff3f6]/60 uppercase">
              {UI_COPY.pillarsSection.selectedProjects[lang]}
            </p>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {pillar.projects.map((project, idx) => {
                const isLastOdd =
                  pillar.projects.length > 1 &&
                  pillar.projects.length % 2 === 1 &&
                  idx === pillar.projects.length - 1;
                return (
                <article
                  key={project.id}
                  className={cn(
                    "flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition-colors hover:border-white/20",
                    isLastOdd && "lg:col-span-2"
                  )}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h2 className="text-lg font-semibold text-white">
                          {project.title}
                        </h2>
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
                          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[#dff3f6]/85 transition-colors hover:border-white/30 hover:text-white"
                          title={UI_COPY.pillarsSection.viewRepo[lang]}
                        >
                          <span>Repo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : null}
                    </div>

                    <p className="mt-3.5 text-xs leading-relaxed text-[#dff3f6]/75 sm:text-sm">
                      {project.description[lang]}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {project.highlights[lang].map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#dff3f6]/72 sm:text-[13px]"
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

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-[#dff3f6]/65"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
                );
              })}
            </div>
          </div>

          {/* Bottom Prev / Next & Jump to Experience */}
          <div
            className={cn(
              "mt-12 flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-8 transition-opacity duration-300 sm:flex-row sm:items-center",
              entered && !closing ? "opacity-100 delay-100" : "opacity-0"
            )}
          >
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectPillar(prevPillar.id)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 font-mono text-xs text-[#dff3f6]/80 transition-colors hover:border-white/25 hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>
                  {prevPillar.index} {prevPillar.shortTitle[lang]}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onSelectPillar(nextPillar.id)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 font-mono text-xs text-[#dff3f6]/80 transition-colors hover:border-white/25 hover:text-white"
              >
                <span>
                  {nextPillar.index} {nextPillar.shortTitle[lang]}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => triggerClose("experience")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#62c8d4]/45 bg-[#62c8d4]/15 px-4 py-2 font-mono text-xs font-medium text-white transition-colors hover:bg-[#62c8d4]/25"
              >
                <span>{UI_COPY.nav.experience[lang]}</span>
                <span>&</span>
                <span>{UI_COPY.nav.contact[lang]}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
