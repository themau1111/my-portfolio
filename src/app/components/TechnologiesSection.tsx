"use client";

import { useTranslations } from "next-intl";

const technologies = ["react", "next", "typescript", "tailwind", "three", "framer"] as const;

export default function TechnologiesSection() {
  const t = useTranslations();

  return (
    <section className="section-shell py-20" id="stack">
      <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="section-kicker">{t("technologies.kicker")}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{t("technologies.title")}</h2>
        </div>
        <p className="max-w-md text-slate-400">{t("technologies.description")}</p>
      </div>
      <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {technologies.map((technology, index) => (
          <li className="rounded-xl border border-white/10 bg-white/[0.035] px-4 py-4 text-slate-200 transition hover:border-cyan-300/40 hover:bg-cyan-300/5" key={technology}>
            <span className="mr-3 text-xs text-cyan-200">0{index + 1}</span>
            {t(`technologies.list.${technology}`)}
          </li>
        ))}
      </ul>
    </section>
  );
}
