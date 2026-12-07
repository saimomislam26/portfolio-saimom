import { useState } from "react";
import { FiArrowUpRight, FiCheck, FiChevronDown } from "react-icons/fi";
import { projects, type Project } from "../data";
import { Reveal, Section } from "./ui";
import CaseStudies from "./CaseStudies";

const ProjectCard = ({ p, i }: { p: Project; i: number }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="card group flex h-full flex-col overflow-hidden hover:-translate-y-1">
      <div className="relative h-32 overflow-hidden bg-gradient-to-br from-violet/30 via-ink to-cyan/20">
        <span className="absolute bottom-3 left-5 font-mono text-5xl font-bold text-text/10">{String(i + 1).padStart(2, "0")}</span>
        <span className="absolute left-5 top-4 rounded-full bg-fg/10 px-3 py-1 font-mono text-xs text-text">{p.category}</span>
        {p.link && (
          <a
            href={p.link}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${p.title}`}
            className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-fg/10 text-lg transition hover:bg-cyan hover:text-ink"
          >
            <FiArrowUpRight />
          </a>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-semibold">{p.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{p.desc}</p>
        {p.features && (
          <div className="mt-4">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              className="flex items-center gap-1 font-mono text-xs text-cyan"
            >
              {open ? "Hide" : "Show"} key features ({p.features.length})
              <FiChevronDown className={`transition ${open ? "rotate-180" : ""}`} />
            </button>
            {open && (
              <ul className="mt-3 space-y-2">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2 text-sm leading-relaxed text-muted">
                    <FiCheck className="mt-1 shrink-0 text-cyan" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
        <div className="mt-auto flex flex-wrap gap-2 pt-4">{p.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
      </div>
    </div>
  );
};

const Projects = () => (
  <Section id="projects" eyebrow="04 — Projects" title="Glimpse of my work">
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p, i) => (
        <Reveal key={p.title} delay={(i % 3) * 0.08} className="h-full">
          <ProjectCard p={p} i={i} />
        </Reveal>
      ))}
    </div>
    <CaseStudies />
  </Section>
);

export default Projects;
