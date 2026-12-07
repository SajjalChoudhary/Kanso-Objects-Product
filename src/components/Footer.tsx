interface FooterProps {
  onSelectAllCatalog: () => void;
  onSelectUnderTwenty: () => void;
}

export function Footer({ onSelectAllCatalog, onSelectUnderTwenty }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-10 text-sm text-slate-600 transition-colors duration-200 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-slate-900 dark:text-zinc-100">
            Atelier
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-zinc-500">
            Curated deskware, ceramics, and paper objects · Portland &amp; Kyoto
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium">
          <a
            href="#catalog"
            onClick={onSelectAllCatalog}
            className="transition-colors hover:text-slate-900 dark:hover:text-zinc-100"
          >
            All Objects
          </a>
          <a
            href="#catalog"
            onClick={onSelectUnderTwenty}
            className="transition-colors hover:text-slate-900 dark:hover:text-zinc-100"
          >
            Under $20
          </a>
          <a
            href="#materials"
            className="transition-colors hover:text-slate-900 dark:hover:text-zinc-100"
          >
            Materials
          </a>
          <span className="text-slate-400 dark:text-zinc-600">
            &copy; {new Date().getFullYear()} Atelier
          </span>
        </div>
      </div>
    </footer>
  );
}
