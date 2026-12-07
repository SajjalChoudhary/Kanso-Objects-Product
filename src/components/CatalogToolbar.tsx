import { Moon, Search, SlidersHorizontal, Sun, X } from 'lucide-react';
import { ACCENT_THEMES } from '../data/products';
import { AccentTheme, ProductCategory, SortOption, ThemeMode } from '../types/catalog';

interface CatalogToolbarProps {
  underTwentyOnly: boolean;
  onToggleUnderTwenty: (value: boolean) => void;
  selectedCategory: 'All' | ProductCategory;
  onSelectCategory: (category: 'All' | ProductCategory) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  themeMode: ThemeMode;
  onToggleThemeMode: () => void;
  accentTheme: AccentTheme;
  onSelectAccentTheme: (accent: AccentTheme) => void;
  totalCount: number;
  underTwentyCount: number;
  filteredCount: number;
}

const CATEGORIES: ('All' | ProductCategory)[] = ['All', 'Deskware', 'Tabletop', 'Paper'];

export function CatalogToolbar({
  underTwentyOnly,
  onToggleUnderTwenty,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  themeMode,
  onToggleThemeMode,
  accentTheme,
  onSelectAccentTheme,
  totalCount,
  underTwentyCount,
  filteredCount,
}: CatalogToolbarProps) {
  return (
    <div className="mb-8 space-y-5 border-b border-slate-200 pb-6 dark:border-zinc-800">
      {/* Row 1: Section Title + Interactive Color Theme Bar */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-zinc-100">
            Product Catalog
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">
            Showing{' '}
            <span className="font-mono font-medium tabular-nums text-slate-900 dark:text-zinc-100">
              {filteredCount}
            </span>{' '}
            of{' '}
            <span className="font-mono tabular-nums">{totalCount}</span> studio objects
            {underTwentyOnly ? ' · Filtered under $20' : ''}
          </p>
        </div>

        {/* Interactive Color Theme & Light/Dark Switcher */}
        <div
          aria-label="Color theme settings"
          className="flex flex-wrap items-center gap-3 self-start rounded-xl border border-slate-200 bg-white p-1.5 sm:self-auto dark:border-zinc-800 dark:bg-zinc-900"
        >
          <div className="flex items-center gap-1.5 px-2">
            <span className="text-xs font-medium text-slate-500 dark:text-zinc-400">
              Theme
            </span>
            <div className="flex items-center gap-1.5">
              {ACCENT_THEMES.map((theme) => {
                const isActive = accentTheme === theme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => onSelectAccentTheme(theme.id)}
                    aria-label={`Use ${theme.label} accent color`}
                    aria-pressed={isActive}
                    title={`${theme.label} accent`}
                    className={`relative flex h-6 w-6 cursor-pointer items-center justify-center rounded-full transition-transform duration-150 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 dark:focus-visible:outline-zinc-100 ${
                      isActive
                        ? 'ring-2 ring-slate-900 ring-offset-2 ring-offset-white dark:ring-zinc-100 dark:ring-offset-zinc-900'
                        : 'opacity-80 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: theme.swatchHex }}
                  />
                );
              })}
            </div>
          </div>

          <div className="h-5 w-px bg-slate-200 dark:bg-zinc-800" aria-hidden="true" />

          <button
            type="button"
            onClick={onToggleThemeMode}
            aria-label={`Switch to ${themeMode === 'light' ? 'dark' : 'light'} mode`}
            className="inline-flex min-h-[34px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            {themeMode === 'light' ? (
              <>
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Dark Mode</span>
              </>
            ) : (
              <>
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Light Mode</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Row 2: Price Filter ("Under $20"), Category Filter, Search & Sort */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          {/* Primary Price Filter Control */}
          <div
            role="group"
            aria-label="Price filter"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <button
              type="button"
              onClick={() => onToggleUnderTwenty(false)}
              aria-pressed={!underTwentyOnly}
              style={
                !underTwentyOnly
                  ? {
                      backgroundColor: 'var(--accent-primary)',
                      color: 'var(--accent-on-primary)',
                    }
                  : undefined
              }
              className={`min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] ${
                !underTwentyOnly
                  ? 'shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              All Products <span className="font-mono tabular-nums opacity-85">({totalCount})</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleUnderTwenty(!underTwentyOnly)}
              aria-pressed={underTwentyOnly}
              style={
                underTwentyOnly
                  ? {
                      backgroundColor: 'var(--accent-primary)',
                      color: 'var(--accent-on-primary)',
                    }
                  : undefined
              }
              className={`inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] ${
                underTwentyOnly
                  ? 'shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Under $20</span>
              <span className="font-mono tabular-nums opacity-85">({underTwentyCount})</span>
            </button>
          </div>

          {/* Category Segmented Tabs */}
          <div
            role="group"
            aria-label="Category filter"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-900"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onSelectCategory(category)}
                  aria-pressed={active}
                  className={`min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] ${
                    active
                      ? 'bg-slate-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-wrap items-center gap-2.5 sm:flex-nowrap">
          <div className="relative flex-1 sm:w-56 sm:flex-none">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-zinc-500"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search objects..."
              aria-label="Search products"
              className="min-h-[42px] w-full rounded-lg border border-slate-200 bg-white py-2 pr-8 pl-9 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-[var(--accent-primary)] focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder-zinc-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded p-0.5 text-slate-400 hover:text-slate-700 dark:text-zinc-500 dark:hover:text-zinc-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <label className="sr-only" htmlFor="catalog-sort">
            Sort products
          </label>
          <select
            id="catalog-sort"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="min-h-[42px] cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition-colors focus:border-[var(--accent-primary)] focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>
    </div>
  );
}
