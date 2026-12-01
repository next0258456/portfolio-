"use client";

import * as React from "react";
import { ArrowDown } from "lucide-react";
import {
  FolderSheet,
  FrostedFolderLookbook,
} from "@/components/ui/frosted-folder-lookbook";
import { Navbar } from "@/components/navbar";
import { PillarZoomView, ZoomOrigin } from "@/components/pillar-zoom-view";
import { ExperienceSection } from "@/components/experience-section";
import { ContactFooter } from "@/components/contact-footer";
import { Lang, PILLARS, PillarId, PROFILE } from "@/data/portfolio";
import { trackEvent } from "@/lib/analytics";

export function PortfolioClient() {
  const [lang, setLang] = React.useState<Lang>("vi");
  const [zoomedPillarId, setZoomedPillarId] = React.useState<PillarId | null>(
    null
  );
  const [zoomOrigin, setZoomOrigin] = React.useState<ZoomOrigin | null>(null);
  const [folderOpen, setFolderOpen] = React.useState(false);

  const sheets: FolderSheet[] = React.useMemo(
    () =>
      PILLARS.map((p) => ({
        id: p.id,
        image: p.sheetImage,
        alt: `${p.title[lang]} — ${p.sheetDetail[lang]}`,
        code: p.sheetCode,
        title: p.title[lang],
        detail: p.sheetDetail[lang],
      })),
    [lang]
  );

  const zoomedPillar = React.useMemo(
    () => PILLARS.find((p) => p.id === zoomedPillarId) ?? null,
    [zoomedPillarId]
  );

  const activeIndex = React.useMemo(
    () => PILLARS.findIndex((p) => p.id === zoomedPillarId),
    [zoomedPillarId]
  );

  const handleOpenPillarFromNav = React.useCallback((id: PillarId) => {
    trackEvent("pillar_zoom", { pillar: id, source: "navbar" });
    setZoomOrigin(null);
    setZoomedPillarId(id);
  }, []);

  const handleSheetClick = React.useCallback(
    (sheet: FolderSheet, _index: number, rect: DOMRect, rotation: number) => {
      if (!sheet.id) return;
      trackEvent("pillar_zoom", { pillar: sheet.id, source: "folder_card" });
      setZoomOrigin({ rect, rotation });
      setZoomedPillarId(sheet.id as PillarId);
    },
    []
  );

  const handleToggleLang = React.useCallback(() => {
    setLang((prev) => {
      const next = prev === "vi" ? "en" : "vi";
      trackEvent("lang_toggle", { lang: next });
      return next;
    });
  }, []);

  const handleFolderOpenChange = React.useCallback((open: boolean) => {
    setFolderOpen(open);
    trackEvent("folder_toggle", { open });
  }, []);

  const handleCloseZoom = React.useCallback(
    (scrollTarget?: "experience" | "contact") => {
      setZoomedPillarId(null);
      setZoomOrigin(null);
      if (scrollTarget) {
        requestAnimationFrame(() => {
          const el = document.getElementById(scrollTarget);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
      }
    },
    []
  );

  return (
    <div id="top" className="min-h-screen bg-[#090a08] text-[#dff3f6]">
      <Navbar
        lang={lang}
        onToggleLang={handleToggleLang}
        activePillar={zoomedPillarId}
        onOpenPillar={handleOpenPillarFromNav}
      />

      {/* Hero Stage hosting FrostedFolderLookbook */}
      <main>
        <section className="relative pt-14">
          {/* Subtle single-line identity bar over stage on md+ screens */}
          <div className="pointer-events-none absolute inset-x-0 top-16 z-20 mx-auto hidden max-w-6xl items-center justify-between gap-4 px-6 md:flex">
            <div className="truncate font-mono text-[10px] tracking-[0.26em] text-[#dff3f6]/55 uppercase">
              {PROFILE.role[lang]}
            </div>
            <div className="shrink-0 font-mono text-[10px] tracking-[0.24em] text-[#62c8d4]/75 uppercase">
              {folderOpen
                ? lang === "vi"
                  ? "Bấm vào thẻ để phóng to chi tiết"
                  : "Click any card to zoom in"
                : lang === "vi"
                  ? "01 Tài chính · 02 Mô hình · 03 Dữ liệu · 04 AI"
                  : "01 Finance · 02 Model · 03 Data · 04 AI"}
            </div>
          </div>

          <FrostedFolderLookbook
            title={PROFILE.folder.title[lang]}
            subtitle={PROFILE.folder.subtitle[lang]}
            line={PROFILE.folder.line[lang]}
            footer={PROFILE.folder.footer[lang]}
            wordmark={PROFILE.wordmark}
            sheets={sheets}
            openLabel={PROFILE.folder.openLabel[lang]}
            closeLabel={PROFILE.folder.closeLabel[lang]}
            tint="#62c8d4"
            paper="#f3f7f9"
            background="#090a08"
            height="calc(100svh - 3.5rem)"
            onOpenChange={handleFolderOpenChange}
            onSheetClick={handleSheetClick}
            activeSheetIndex={folderOpen && activeIndex >= 0 ? activeIndex : null}
            hiddenSheetIndex={
              zoomedPillarId !== null && zoomOrigin !== null && activeIndex >= 0
                ? activeIndex
                : null
            }
            disableEscape={zoomedPillarId !== null}
          />

          {/* Scroll cue straight to Experience & Contact */}
          <a
            href="#experience"
            className="absolute right-4 bottom-5 z-20 inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#090a08]/75 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.2em] text-[#dff3f6]/75 uppercase backdrop-blur-sm transition-colors hover:border-[#62c8d4]/60 hover:text-white sm:right-6"
          >
            <span>{PROFILE.folder.scrollCue[lang]}</span>
            <ArrowDown className="h-3 w-3 text-[#62c8d4]" />
          </a>
        </section>

        <ExperienceSection lang={lang} />
      </main>

      <ContactFooter lang={lang} />

      <PillarZoomView
        pillar={zoomedPillar}
        origin={zoomOrigin}
        lang={lang}
        onToggleLang={handleToggleLang}
        onClose={handleCloseZoom}
        onSelectPillar={(id) => {
          trackEvent("pillar_zoom", { pillar: id, source: "dialog_switch" });
          setZoomOrigin(null);
          setZoomedPillarId(id);
        }}
      />
    </div>
  );
}
