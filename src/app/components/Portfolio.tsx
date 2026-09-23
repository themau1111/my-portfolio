"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { ArrowDown, ArrowUpRight, Globe2, Github, Sparkles } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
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

export default function Portfolio() {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [activeProject, setActiveProject] = useState<number | null>(null);

  const toggleLanguage = async () => {
    await setUserLocale(locale === "es" ? "en" : "es");
    router.refresh();
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#06080e] text-white">
      <a className="skip-link" href="#content">{t("a11y.skip")}</a>
      {!reduceMotion && <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true"><ClientCanvas activeProject={activeProject} /></div>}
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5 sm:px-8">
        <a className="font-semibold tracking-tight" href="#top" aria-label="Mauricio Lozano">ML<span className="text-cyan-300">.</span></a>
        <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex" aria-label={t("a11y.navigation")}>
          {navItems.map((item) => <a className="transition hover:text-cyan-200 focus-visible:text-cyan-200" href={item.href} key={item.key}>{t(`nav.${item.key}`)}</a>)}
        </nav>
        <button aria-label={t("a11y.language")} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-sm text-white backdrop-blur transition hover:border-cyan-300/60 hover:bg-cyan-300/10 focus-visible:border-cyan-200" onClick={toggleLanguage} type="button">
          <Globe2 aria-hidden="true" className="h-4 w-4" />{locale === "en" ? "ES" : "EN"}
        </button>
      </header>
      <main className="relative z-10" id="content">
        <section className="mx-auto flex min-h-[78svh] w-full max-w-6xl items-center px-6 py-20 sm:px-8" id="top">
          <div className="max-w-3xl">
            <motion.p animate={reduceMotion ? undefined : { opacity: 1, y: 0 }} className="mb-5 flex items-center gap-2 text-sm font-medium uppercase tracking-[0.22em] text-cyan-200" initial={reduceMotion ? undefined : { opacity: 0, y: 12 }}><Sparkles aria-hidden="true" className="h-4 w-4" />{t("hero.eyebrow")}</motion.p>
            <motion.h1 animate={reduceMotion ? undefined : { opacity: 1, y: 0 }} className="text-balance text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-7xl" initial={reduceMotion ? undefined : { opacity: 0, y: 22 }} transition={{ delay: 0.1 }}>{t("hero.title")}</motion.h1>
            <motion.p animate={reduceMotion ? undefined : { opacity: 1, y: 0 }} className="mt-7 max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl" initial={reduceMotion ? undefined : { opacity: 0, y: 22 }} transition={{ delay: 0.2 }}>{t("hero.description")}</motion.p>
            <motion.div animate={reduceMotion ? undefined : { opacity: 1, y: 0 }} className="mt-9 flex flex-wrap gap-3" initial={reduceMotion ? undefined : { opacity: 0, y: 22 }} transition={{ delay: 0.3 }}>
              <a className="button-primary" href="#work">{t("hero.ctaWork")} <ArrowDown aria-hidden="true" className="h-4 w-4" /></a>
              <a className="button-secondary" href="https://github.com/themau1111" rel="me noopener noreferrer" target="_blank"><Github aria-hidden="true" className="h-4 w-4" /> {t("hero.ctaGithub")}</a>
            </motion.div>
            <div className="mt-14 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-slate-500" aria-hidden="true">
              <span className="text-cyan-200">01</span><span className="h-px w-12 bg-white/20" />{t("hero.scroll")}
            </div>
          </div>
        </section>
        <section className="section-shell" id="about">
          <div className="grid gap-8 border-y border-white/10 py-12 md:grid-cols-[0.8fr_1.2fr] md:py-16">
            <p className="section-kicker">{t("about.kicker")}</p>
            <div><h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{t("about.title")}</h2><p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">{t("about.description")}</p></div>
          </div>
        </section>
        <TechnologiesSection />
        <ProjectsSection onProjectFocus={setActiveProject} />
        <ProcessSection />
        <ContactSection />
      </main>
      <footer className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-8"><p>{t("rights")}</p><a className="inline-flex items-center gap-2 transition hover:text-cyan-200 focus-visible:text-cyan-200" href="#top">{t("footer.top")} <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></a></footer>
    </div>
  );
}
