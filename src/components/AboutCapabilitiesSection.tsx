import { CAPABILITIES, TESTIMONIAL } from '../data/portfolioData';

export default function AboutCapabilitiesSection() {
  return (
    <section id="about" className="border-b border-zinc-200/80 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#2563EB]">About &amp; Approach</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#09090B] sm:text-4xl [text-wrap:balance]">
              Bridging visual craft with production browser engineering.
            </h2>

            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-zinc-600">
              <p>
                Trained in editorial typography and computer science, I treat the browser as a
                tactile medium. Every project starts with semantic HTML structure, disciplined
                spacing grids, and clear user flows before any polish is layered on top.
              </p>
              <p>
                Whether building a zero-dependency marketing site or a complex financial workspace,
                my focus stays fixed on legibility, responsive balance, and fast interaction times.
              </p>
            </div>

            <figure className="mt-10 rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6 sm:p-7">
              <blockquote className="text-sm leading-relaxed text-zinc-700 sm:text-[15px]">
                &ldquo;{TESTIMONIAL.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 border-t border-zinc-200/80 pt-4 text-xs text-zinc-600">
                <span className="font-semibold text-[#09090B]">{TESTIMONIAL.author}</span>
                <span aria-hidden="true"> · </span>
                <span>
                  {TESTIMONIAL.role}, {TESTIMONIAL.organization}
                </span>
              </figcaption>
            </figure>
          </div>

          <div id="capabilities" className="lg:col-span-7">
            <div className="flex items-baseline justify-between border-b border-zinc-200 pb-4">
              <h3 className="font-display text-xl font-bold tracking-tight text-[#09090B]">
                Core Capabilities
              </h3>
              <span className="text-xs font-medium text-zinc-500">Design &amp; Engineering</span>
            </div>

            <div className="divide-y divide-zinc-200">
              {CAPABILITIES.map((cap) => (
                <div key={cap.index} className="py-6 sm:py-7">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-5">
                    <span className="font-mono text-sm font-medium text-[#2563EB] tabular-nums shrink-0">
                      {cap.index}
                    </span>
                    <div className="space-y-2">
                      <h4 className="font-display text-lg font-bold tracking-tight text-[#09090B] sm:text-xl">
                        {cap.title}
                      </h4>
                      <p className="text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
                        {cap.description}
                      </p>
                      <p className="pt-1 text-xs font-medium text-zinc-500">{cap.tools}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
