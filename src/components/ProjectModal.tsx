import React, { useEffect } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import type { ProjectCaseStudy } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close case study"
        onClick={onClose}
        className="fixed inset-0 bg-black/82 backdrop-blur-sm cursor-default"
      />

      {/* Modal Panel */}
      <div className="animate-modal-in relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#2a2d39] bg-[#0e1015] shadow-2xl">
        {/* Sticky modal header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#1f222c] bg-[#0e1015]/95 px-4 sm:px-6 py-4 backdrop-blur-sm">
          <div className="flex items-center gap-3 text-xs text-[#a6a8b1] font-mono tabular-nums min-w-0">
            <span className="text-[#e8a838]">{project.index}</span>
            <span aria-hidden="true">·</span>
            <span
              className={`rounded px-2 py-0.5 text-[10px] font-medium whitespace-nowrap ${
                project.engagement === 'Client Project'
                  ? 'bg-[#e8a838] text-[#0b0a08]'
                  : 'border border-[#2e3240] bg-[#161820] text-[#d5d7de]'
              }`}
            >
              {project.engagement}
            </span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline truncate">{project.timelineLabel}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#262936] text-[#c9cbd2] hover:border-[#e8a838] hover:text-[#f1f0ec] transition-colors shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Media header */}
        <div className="border-b border-[#1f222c]">
          <ProjectVisual project={project} aspectClass="aspect-[16/9]" priority />
        </div>

        {/* Content body */}
        <div className="p-4 sm:p-8 md:p-10 space-y-7">
          <div className="space-y-3">
            <h2
              id="case-study-modal-title"
              className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-[#f4f2ec]"
            >
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-[#b3b5be] leading-relaxed max-w-2xl">
              {project.subtitle}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-[#262a36] bg-[#14161e] px-2.5 py-0.5 font-mono text-[11px] text-[#c9cbd2]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-[#1f222c]">
            <div>
              <h3 className="font-display text-sm font-semibold text-[#e8a838] mb-2">
                Problem
              </h3>
              <p className="text-sm text-[#c9cbd2] leading-relaxed">
                {project.problem}
              </p>
            </div>
            <div>
              <h3 className="font-display text-sm font-semibold text-[#e8a838] mb-2">
                My Role
              </h3>
              <p className="text-sm text-[#c9cbd2] leading-relaxed">
                {project.role}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-[#1f222c]">
            <div>
              <h3 className="font-display text-sm font-semibold text-[#f4f2ec] mb-3">
                Key Features
              </h3>
              <ul className="space-y-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-[#c9cbd2] leading-relaxed"
                  >
                    <Check className="h-4 w-4 text-[#e8a838] mt-0.5 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-6">
              <div>
                <h3 className="font-display text-sm font-semibold text-[#f4f2ec] mb-2">
                  Result
                </h3>
                <p className="text-sm text-[#c9cbd2] leading-relaxed">
                  {project.result}
                </p>
              </div>

              {project.liveUrl && (
                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#1f222c]">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-[#e8a838] px-4 py-2.5 text-sm font-semibold text-[#0b0a08] hover:bg-[#f3bc56] transition-colors whitespace-nowrap"
                  >
                    {project.liveLabel ?? 'Live Demo'}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
