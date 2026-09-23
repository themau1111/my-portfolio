"use client";

import { ArrowUpRight, ExternalLink } from "lucide-react";
import { useTranslations } from "next-intl";
import { FaGithub, FaMusic, FaPlayCircle } from "react-icons/fa";
import { SiNextdotjs, SiReact, SiTailwindcss, SiTypescript } from "react-icons/si";

export default function ProjectsSection({ onProjectFocus }: { onProjectFocus: (index: number | null) => void }) {
  const t = useTranslations();
  const projects = [
    {
      title: t("projects.items.wedding.title"),
      description: t("projects.items.wedding.description"),
      detail: t("projects.items.wedding.detail"),
      demo: "https://mauykary-wedding.vercel.app/",
      repo: "https://github.com/themau1111/wedding-invitation",
      preview: "wedding",
      technologies: [<SiNextdotjs key="next" title="Next.js" />, <SiReact key="react" title="React" />, <SiTailwindcss key="tailwind" title="Tailwind CSS" />, <SiTypescript key="ts" title="TypeScript" />],
    },
    {
      title: t("projects.items.musicaula.title"),
      description: t("projects.items.musicaula.description"),
      detail: t("projects.items.musicaula.detail"),
      demo: "https://piano-app-seven.vercel.app/",
      repo: "https://github.com/themau1111/piano-app",
      preview: "musicaula",
      technologies: [<SiNextdotjs key="next" title="Next.js" />, <SiReact key="react" title="React" />, <SiTailwindcss key="tailwind" title="Tailwind CSS" />, <SiTypescript key="ts" title="TypeScript" />, <FaMusic key="music" title="Music" />],
    },
  ];

  return (
    <section className="section-shell py-20" id="work">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="section-kicker">{t("projects.kicker")}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{t("projects.title")}</h2>
        </div>
        <p className="max-w-md text-slate-400">{t("projects.description")}</p>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {projects.map((project, index) => (
          <article className="group relative flex min-h-[430px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.09] to-white/[0.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/50 hover:shadow-[0_24px_70px_rgba(14,165,233,0.12)] sm:p-8" key={project.title} onBlur={() => onProjectFocus(null)} onFocus={() => onProjectFocus(index)} onMouseEnter={() => onProjectFocus(index)} onMouseLeave={() => onProjectFocus(null)}>
            <div className="absolute right-6 top-5 text-5xl font-semibold tracking-tighter text-white/[0.06]">0{index + 1}</div>
            <div>
              <div className="project-preview" aria-label={t("projects.livePreview")}>
                <iframe loading="lazy" sandbox="allow-same-origin allow-scripts allow-forms allow-popups" src={project.demo} title={`${project.title} ${t("projects.livePreview")}`} />
                <span className="preview-badge"><ExternalLink aria-hidden="true" className="h-3 w-3" /> {t("projects.live")}</span>
              </div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-cyan-200">{project.detail}</p>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight">{project.title}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-slate-300">{project.description}</p>
              <div className="mt-6 flex flex-wrap gap-3 text-lg text-cyan-200" aria-label={t("projects.technologies")}>{project.technologies}</div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="button-primary" href={project.demo} rel="noopener noreferrer" target="_blank"><FaPlayCircle aria-hidden="true" /> {t("projects.demo")} <ArrowUpRight aria-hidden="true" className="h-4 w-4" /></a>
              <a className="button-secondary" href={project.repo} rel="noopener noreferrer" target="_blank"><FaGithub aria-hidden="true" /> {t("projects.repo")}</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
