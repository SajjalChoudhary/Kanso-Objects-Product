import { ShoppingBag } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onSelectAllCatalog: () => void;
  onSelectUnderTwenty: () => void;
}

export function Header({
  cartCount,
  onOpenCart,
  onSelectAllCatalog,
  onSelectUnderTwenty,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 h-16 border-b border-slate-200/80 bg-slate-50/90 backdrop-blur-md transition-colors duration-200 dark:border-zinc-800/80 dark:bg-zinc-950/90">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-display shrink-0 whitespace-nowrap text-lg font-bold tracking-tight text-slate-900 dark:text-zinc-100"
        >
          Atelier
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex dark:text-zinc-400"
        >
          <a
            href="#catalog"
            onClick={onSelectAllCatalog}
            className="shrink-0 whitespace-nowrap transition-colors duration-150 hover:text-slate-900 hover:underline hover:underline-offset-4 dark:hover:text-zinc-100"
          >
            Catalog
          </a>
          <a
            href="#catalog"
            onClick={onSelectUnderTwenty}
            className="shrink-0 whitespace-nowrap transition-colors duration-150 hover:text-slate-900 hover:underline hover:underline-offset-4 dark:hover:text-zinc-100"
          >
            Under $20
          </a>
          <a
            href="#materials"
            className="shrink-0 whitespace-nowrap transition-colors duration-150 hover:text-slate-900 hover:underline hover:underline-offset-4 dark:hover:text-zinc-100"
          >
            Materials
          </a>
          <a
            href="#studio"
            className="shrink-0 whitespace-nowrap transition-colors duration-150 hover:text-slate-900 hover:underline hover:underline-offset-4 dark:hover:text-zinc-100"
          >
            Studio
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex shrink-0 items-center">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag with ${cartCount} items`}
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: 'var(--accent-on-primary)',
            }}
            className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-transform duration-150 hover:opacity-95 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Bag</span>
            <span className="font-mono tabular-nums">({cartCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
