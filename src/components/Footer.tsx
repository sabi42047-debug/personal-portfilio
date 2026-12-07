import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-zinc-200 bg-white py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="text-xs text-zinc-500">
          &copy; <span className="font-mono tabular-nums">{currentYear}</span> Abishek S.
          Designed &amp; engineered with HTML, CSS, and JavaScript.
        </p>

        <div className="flex items-center gap-6 text-xs font-medium text-zinc-600">
          <a href="#work" className="transition-colors hover:text-[#09090B]">
            Work
          </a>
          <a href="#about" className="transition-colors hover:text-[#09090B]">
            About
          </a>
          <a href="#capabilities" className="transition-colors hover:text-[#09090B]">
            Capabilities
          </a>
          <a href="#contact" className="transition-colors hover:text-[#09090B]">
            Contact
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1 text-[#09090B] transition-colors hover:text-[#2563EB] cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
