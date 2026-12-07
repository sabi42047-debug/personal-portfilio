import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectLightboxProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  onInquireSimilar: (project: ProjectItem) => void;
}

export default function ProjectLightbox({
  project,
  onClose,
  onNavigate,
  onInquireSimilar,
}: ProjectLightboxProps) {
  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onNavigate('prev');
      } else if (event.key === 'ArrowRight') {
        onNavigate('next');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onNavigate]);

  if (!project) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090B]/75 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-zinc-200 bg-white/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex min-w-0 items-center gap-2 text-xs font-medium text-zinc-500">
            <span className="truncate">{project.client}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums shrink-0">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{project.category}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('prev')}
              aria-label="Previous project"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-[#09090B] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('next')}
              aria-label="Next project"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-[#09090B] cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#09090B] text-white transition-colors hover:bg-[#2563EB] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          {project.imageUrl ? (
            <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100">
              <img
                src={project.imageUrl}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                className="max-h-[420px] w-full object-cover"
              />
            </div>
          ) : (
            <div className="rounded-xl border border-zinc-200 bg-zinc-950 p-8 text-white">
              <p className="font-mono text-xs text-zinc-400">System Architecture Overview</p>
              <p className="mt-2 font-display text-2xl font-bold">{project.title}</p>
              <p className="mt-2 max-w-2xl text-sm text-zinc-300">{project.summary}</p>
            </div>
          )}

          <div className="mt-8">
            <h2
              id="lightbox-project-title"
              className="font-display text-2xl font-bold tracking-tight text-[#09090B] sm:text-3xl"
            >
              {project.title}
            </h2>
            <p className="mt-2 text-sm font-medium text-zinc-500">{project.role}</p>
            <p className="mt-4 text-base leading-relaxed text-zinc-700">{project.summary}</p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-zinc-200 pt-8 md:grid-cols-3">
            <div>
              <h3 className="text-xs font-semibold tracking-wide text-zinc-500">Challenge</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700">{project.challenge}</p>
            </div>
            <div>
              <h3 className="text-xs font-semibold tracking-wide text-zinc-500">Solution</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700">{project.solution}</p>
            </div>
            <div>
              <h3 className="text-xs font-semibold tracking-wide text-[#2563EB]">Outcome</h3>
              <p className="mt-2 text-sm font-medium leading-relaxed text-[#09090B]">
                {project.outcome}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-6 border-t border-zinc-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-zinc-500">Deliverables &amp; Stack</p>
              <p className="text-sm text-zinc-700">
                {[...project.deliverables, ...project.stack].join(' · ')}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onInquireSimilar(project)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1D4ED8] cursor-pointer"
            >
              <span>Discuss a Similar Project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
