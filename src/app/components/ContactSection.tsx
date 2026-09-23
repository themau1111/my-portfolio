"use client";

import { ArrowUpRight, Github, Orbit } from "lucide-react";
import { useTranslations } from "next-intl";

export default function ContactSection() {
  const t = useTranslations();

  return (
    <section className="section-shell py-12 sm:py-20" id="contact">
      <div className="contact-panel relative overflow-hidden rounded-3xl border border-cyan-200/20 px-6 py-12 sm:px-10 sm:py-16">
        <Orbit aria-hidden="true" className="absolute -right-8 -top-8 h-44 w-44 text-cyan-200/10" strokeWidth={0.7} />
        <p className="section-kicker">{t("contact.kicker")}</p>
        <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">{t("contact.title")}</h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">{t("contact.description")}</p>
        <a className="button-primary mt-8" href="https://github.com/themau1111" rel="me noopener noreferrer" target="_blank">
          <Github aria-hidden="true" className="h-4 w-4" /> {t("contact.cta")} <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
