"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { useTranslations } from "next-intl";

const projects = [
  { id: "laser", demos: [{ image: "laser", url: "https://app.laserstudio.cc", repo: null }] },
  { id: "wedding", demos: [
    { image: "botanical", url: "https://mauykary-wedding.vercel.app", repo: "wedding-invitation" },
    { image: "envelope", url: "https://invitation-2-kappa.vercel.app", repo: "invitation-2" },
  ] },
  { id: "musicaula", demos: [{ image: "musicaula", url: "https://musicaula.vercel.app", repo: "piano-app" }] },
] as const;

export type ProjectId = typeof projects[number]["id"];

export default function ProjectsSection({ onProjectFocus }: { onProjectFocus: (id: ProjectId | null) => void }) {
  const t = useTranslations("projects");
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const cards = section.current?.querySelectorAll("article");
    if (!cards) return;

    function syncProject() {
      const center = window.innerHeight / 2;
      let current: ProjectId | null = null;
      cards?.forEach((card, index) => {
        const { top, bottom } = card.getBoundingClientRect();
        if (top <= center && center < bottom) current = projects[index].id;
      });
      onProjectFocus(current);
    }

    function onBlur(event: FocusEvent) {
      if (event.target instanceof Node && section.current?.contains(event.target)) syncProject();
    }

    syncProject();
    document.addEventListener("focusout", onBlur);
    window.addEventListener("scroll", syncProject);
    window.addEventListener("resize", syncProject);
    return () => {
      document.removeEventListener("focusout", onBlur);
      window.removeEventListener("scroll", syncProject);
      window.removeEventListener("resize", syncProject);
    };
  }, [onProjectFocus]);

  return (
    <section ref={section} className="section-shell" id="work">
      <h2>{t("title")}</h2>
      {projects.map(({ id, demos }) => (
        <article key={id} onFocus={() => onProjectFocus(id)}>
          <div>
            <p className="section-kicker">{t(`items.${id}.detail`)}</p>
            <h3>{t(`items.${id}.title`)}</h3>
            <p className="leading-relaxed text-stone-300">{t(`items.${id}.description`)}</p>
          </div>
          <div className={id === "wedding" ? "grid grid-cols-2 gap-3 sm:gap-6" : ""}>
            {demos.map(({ image, url, repo }) => {
              const label = id === "wedding" ? t(`items.wedding.${image}`) : t(`items.${id}.title`);
              return (
                <div key={image} className="min-w-0">
                  <a className="demo" href={url} target="_blank" rel="noopener noreferrer" aria-label={`${t("demo")} · ${label}`}>
                    <Image src={`/${image}.webp`} alt="" width={id === "wedding" ? 448 : 1200} height={id === "wedding" ? 560 : 760} unoptimized />
                    <span>{id === "wedding" ? label : t("demo")} <ArrowUpRight size={18} /></span>
                  </a>
                  {repo && <a className="source" href={`https://github.com/themau1111/${repo}`} target="_blank" rel="noopener noreferrer" aria-label={`GitHub · ${label}`}><Github size={15} /> GitHub</a>}
                </div>
              );
            })}
          </div>
        </article>
      ))}
    </section>
  );
}
