"use client";

import { ArrowUpRight, Github, Linkedin, Mail, Orbit } from "lucide-react";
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
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="button-primary" href="mailto:mau_02-95@hotmail.com"><Mail aria-hidden="true" className="h-4 w-4" /> {t("contact.email")}</a>
          <a className="button-secondary" href="https://www.linkedin.com/in/mauricio-lozano-6783ba130/" rel="me noopener noreferrer" target="_blank"><Linkedin aria-hidden="true" className="h-4 w-4" /> LinkedIn <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></a>
          <a className="button-secondary" href="https://github.com/themau1111" rel="me noopener noreferrer" target="_blank"><Github aria-hidden="true" className="h-4 w-4" /> GitHub <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></a>
        </div>
      </div>
    </section>
  );
}
