import { useMemo, useState } from 'react';
import { ArrowUpRight, Grid2x2 } from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';

interface WorkSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'Web Apps', 'Design Systems', 'Editorial'];

function ProjectSpecimenGraphic() {
  return (
    <div className="relative flex h-full min-h-[220px] w-full items-center justify-center overflow-hidden bg-zinc-950 p-6 sm:p-8">
      <div className="grid w-full max-w-md grid-cols-12 gap-3">
        <div className="col-span-5 rounded-xl border border-zinc-800 bg-zinc-900/90 p-4">
          <p className="font-mono text-[11px] text-zinc-400">Token Scale</p>
          <div className="mt-3 space-y-2">
            <div className="flex items-center justify-between text-xs text-zinc-200 tabular-nums">
              <span>space-4</span>
              <span className="font-mono text-zinc-400">16px</span>
            </div>
            <div className="h-1.5 w-12 rounded-sm bg-[#2563EB]" />
            <div className="flex items-center justify-between text-xs text-zinc-200 tabular-nums">
              <span>space-8</span>
              <span className="font-mono text-zinc-400">32px</span>
            </div>
            <div className="h-1.5 w-24 rounded-sm bg-zinc-400" />
            <div className="flex items-center justify-between text-xs text-zinc-200 tabular-nums">
              <span>radius-lg</span>
              <span className="font-mono text-zinc-400">16px</span>
            </div>
          </div>
        </div>

        <div className="col-span-7 flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900/90 p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] text-zinc-400">Contrast Matrix</span>
            <span className="font-mono text-[11px] text-[#60A5FA] tabular-nums">AA 7.4:1</span>
          </div>
          <div className="my-3 grid grid-cols-4 gap-2">
            <div className="h-9 rounded-md bg-[#FAFAFA]" />
            <div className="h-9 rounded-md bg-zinc-200" />
            <div className="h-9 rounded-md bg-[#2563EB]" />
            <div className="h-9 rounded-md border border-zinc-700 bg-zinc-950" />
          </div>
          <div className="flex items-center justify-between border-t border-zinc-800 pt-2.5 text-[11px] text-zinc-400">
            <span>42 Primitives</span>
            <span className="font-mono tabular-nums">0 Regressions</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WorkSection({ onSelectProject }: WorkSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') {
      return PROJECTS;
    }
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="work" className="border-b border-zinc-200/80 bg-[#FAFAFA] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#2563EB]">Selected Work</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#09090B] sm:text-4xl [text-wrap:balance]">
              Shipped interfaces across web applications and editorial systems.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-100/90 p-1 self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-white text-[#09090B] shadow-xs'
                      : 'text-zinc-600 hover:text-[#09090B]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {filteredProjects.map((project, index) => {
            const isAllView = activeCategory === 'All';
            const isWideHeroCard = isAllView && index === 0;
            const isTallSideCard = isAllView && index === 1;
            const isBottomFullCard = isAllView && index === 4;

            let colSpanClass = 'lg:col-span-6';
            if (isWideHeroCard) {
              colSpanClass = 'lg:col-span-8';
            } else if (isTallSideCard) {
              colSpanClass = 'lg:col-span-4';
            } else if (isBottomFullCard) {
              colSpanClass = 'lg:col-span-12';
            }

            const hasImage = Boolean(project.imageUrl) && !failedImages[project.id];

            return (
              <article
                key={project.id}
                className={`${colSpanClass} group overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-colors duration-150 hover:border-zinc-300`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className={`flex h-full w-full text-left cursor-pointer ${
                    isBottomFullCard ? 'flex-col lg:grid lg:grid-cols-12' : 'flex-col'
                  }`}
                >
                  <div
                    className={`relative overflow-hidden bg-zinc-100 ${
                      isBottomFullCard
                        ? 'lg:col-span-6 lg:h-full'
                        : isWideHeroCard
                          ? 'aspect-[16/9] w-full'
                          : isTallSideCard
                            ? 'aspect-[4/3] w-full lg:aspect-auto lg:h-64'
                            : 'aspect-[4/3] w-full'
                    }`}
                  >
                    {project.id === 'forma-token-system' ? (
                      <ProjectSpecimenGraphic />
                    ) : hasImage ? (
                      <img
                        src={project.imageUrl}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() => handleImageError(project.id)}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex h-full min-h-[220px] w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200 p-6 text-center">
                        <Grid2x2 className="h-8 w-8 text-zinc-400" aria-hidden="true" />
                        <p className="mt-2 font-display text-base font-semibold text-zinc-800">
                          {project.title}
                        </p>
                      </div>
                    )}
                  </div>

                  <div
                    className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
                      isBottomFullCard ? 'lg:col-span-6 lg:p-8' : ''
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.client}</span>
                      </div>

                      <div className="mt-2.5 flex items-start justify-between gap-4">
                        <h3 className="font-display text-xl font-bold tracking-tight text-[#09090B] transition-colors duration-150 group-hover:text-[#2563EB] sm:text-2xl">
                          {project.title}
                        </h3>
                        <ArrowUpRight
                          className="mt-1 h-5 w-5 shrink-0 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563EB]"
                          aria-hidden="true"
                        />
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-100 pt-4 text-xs text-zinc-500">
                      <span>{project.stack.join(' · ')}</span>
                      <span className="font-semibold text-[#09090B] group-hover:text-[#2563EB]">
                        Read Case Study
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
