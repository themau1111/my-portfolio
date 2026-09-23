"use client";

import { useTranslations } from "next-intl";

const steps = ["discover", "shape", "build", "refine"] as const;

export default function ProcessSection() {
  const t = useTranslations();

  return (
    <section className="section-shell py-20" id="process">
      <div className="grid gap-8 border-y border-white/10 py-12 md:grid-cols-[0.8fr_1.2fr] md:py-16">
        <div>
          <p className="section-kicker">{t("process.kicker")}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{t("process.title")}</h2>
        </div>
        <ol className="grid gap-4 sm:grid-cols-2">
          {steps.map((step, index) => (
            <li className="rounded-xl border border-white/10 bg-white/[0.035] p-5" key={step}>
              <span className="text-xs font-medium tracking-[0.18em] text-cyan-200">0{index + 1}</span>
              <h3 className="mt-5 font-semibold text-white">{t(`process.steps.${step}.title`)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{t(`process.steps.${step}.description`)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
