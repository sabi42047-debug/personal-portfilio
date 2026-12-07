import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Layers } from 'lucide-react';
import { HERO_IMAGE, PORTFOLIO_METRICS } from '../data/portfolioData';

interface HeroSectionProps {
  onContactClick: () => void;
}

const MARQUEE_ITEMS = [
  'Selected Works',
  'Frontend Architecture',
  'Responsive Layouts',
  'Design Systems',
  'Interactive Web',
  'Accessibility',
];

export default function HeroSection({ onContactClick }: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="top" className="border-b border-zinc-200/80 bg-[#FAFAFA]">
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-12 sm:px-6 lg:px-8 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6 py-2">
            <div>
              <p className="text-sm font-medium text-zinc-500">
                Product Designer &amp; Frontend Engineer · Seattle, WA
              </p>

              <h1 className="mt-5 font-display text-[clamp(2.25rem,4.3vw,3.75rem)] font-bold leading-[1.06] tracking-tight text-[#09090B] [text-wrap:balance]">
                Interfaces built with architectural clarity and speed.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-[17px]">
                I partner with product teams and independent studios to design and engineer
                responsive web applications, editorial platforms, and resilient component systems
                using modern HTML, CSS, and JavaScript.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8]"
              >
                <span>View Selected Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-[#09090B] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-50 cursor-pointer"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4 text-zinc-500" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 sm:h-96 lg:h-full lg:min-h-[430px]">
              {!imageFailed ? (
                <img
                  src={HERO_IMAGE.src}
                  alt={HERO_IMAGE.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-100 via-zinc-200/70 to-zinc-100 p-8 text-center">
                  <Layers className="h-10 w-10 text-zinc-400" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-semibold text-zinc-800">
                    Abishek S Studio
                  </p>
                  <p className="mt-1 text-sm text-zinc-500">
                    Interface Engineering &amp; Product Design
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-zinc-200 pt-8 lg:grid-cols-4 lg:gap-8">
          {PORTFOLIO_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className="font-mono text-2xl font-medium tracking-tight text-[#09090B] tabular-nums sm:text-3xl">
                {metric.value}
              </p>
              <p className="text-sm font-semibold text-[#09090B]">{metric.label}</p>
              <p className="text-xs leading-relaxed text-zinc-500">{metric.context}</p>
            </div>
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="overflow-hidden border-t border-zinc-200/80 bg-white py-3.5 text-xs font-medium tracking-wide text-zinc-500"
      >
        <div className="animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="mx-5 inline-flex items-center gap-5 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-zinc-300">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
