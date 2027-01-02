"use client";

import type { ProjectId } from "./ProjectsSection";

import dynamic from "next/dynamic";
import { useState, useSyncExternalStore } from "react";
import { ArrowDown, ArrowUpRight, Globe2, Github } from "lucide-react";
import { useLocale, useNow, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { setUserLocale } from "@/services/locale";
import ProjectsSection from "./ProjectsSection";
import TechnologiesSection from "./TechnologiesSection";
import ProcessSection from "./ProcessSection";
import ContactSection from "./ContactSection";

const ClientCanvas = dynamic(() => import("./ClientCanvas"), { ssr: false });

const navItems = [
  { href: "#about", key: "about" },
  { href: "#work", key: "work" },
  { href: "#process", key: "process" },
  { href: "#stack", key: "stack" },
] as const;

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeMotion(update: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", update);
  return () => query.removeEventListener("change", update);
}

export default function Portfolio() {
  const t = useTranslations();
  const locale = useLocale();
  const year = useNow().getUTCFullYear();
  const router = useRouter();
  const reduceMotion = useSyncExternalStore(subscribeMotion, () => window.matchMedia(motionQuery).matches, () => true);
  const [activeProject, setActiveProject] = useState<ProjectId | null>(null);

  const toggleLanguage = async () => {
    await setUserLocale(locale === "es" ? "en" : "es");
    router.refresh();
  };

  return (
    <div className="relative min-h-screen overflow-x-clip ">
      <a className="skip-link" href="#content">{t("a11y.skip")}</a>
      {!reduceMotion && <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true"><ClientCanvas activeProject={activeProject} /></div>}
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5 sm:px-8">
        <a className="font-semibold tracking-tight" href="#top" aria-label="Mauricio Lozano">ML<span className="text-orange-400">.</span></a>
        <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex" aria-label={t("a11y.navigation")}>
          {navItems.map((item) => <a className="transition hover:text-cyan-200 focus-visible:text-cyan-200" href={item.href} key={item.key}>{t(`nav.${item.key}`)}</a>)}
        </nav>
        <button aria-label={t("a11y.language")} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-sm text-white backdrop-blur transition hover:border-cyan-300/60 hover:bg-cyan-300/10 focus-visible:border-cyan-200" onClick={toggleLanguage} type="button">
          <Globe2 aria-hidden="true" className="h-4 w-4" />{locale === "en" ? "ES" : "EN"}
        </button>
      </header>
      <main className="relative z-10" id="content">
        <section className="section-shell hero" id="top">
          <div>
            <p className="section-kicker">{t("hero.eyebrow")}</p>
            <h1>Mauricio<br />Lozano</h1>
            <p className="max-w-md text-lg text-stone-300">{t("hero.description")}</p>
            <div className="mt-8 flex flex-wrap gap-5">
              <a className="button-primary" href="#work">{t("hero.ctaWork")} <ArrowDown size={16} /></a>
              <a className="button-secondary" href="https://github.com/themau1111" rel="me noopener noreferrer" target="_blank"><Github size={16} /> GitHub</a>
            </div>
          </div>
          <svg className="plot" viewBox="-250 -250 500 500" aria-hidden="true">
            {Array.from({ length: 96 }, (_, i) => (
              <ellipse key={i} rx="203" ry="82" cx="29" transform={`rotate(${i * 3.75}) rotate(${i * 7.5} 29 0)`} />
            ))}
          </svg>
        </section>
        <ProjectsSection onProjectFocus={setActiveProject} />
        <section className="section-shell" id="about">
          <div className="grid gap-8 border-y border-white/10 py-12 md:grid-cols-[0.8fr_1.2fr] md:py-16">
            <p className="section-kicker">{t("about.kicker")}</p>
            <div><h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{t("about.title")}</h2><p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">{t("about.description")}</p></div>
          </div>
        </section>
        <TechnologiesSection />

        <ProcessSection />
        <ContactSection />
      </main>
      <footer className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-8"><p>{t("rights", { year })}</p><a className="inline-flex items-center gap-2 transition hover:text-cyan-200 focus-visible:text-cyan-200" href="#top">{t("footer.top")} <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></a></footer>
    </div>
  );
}
