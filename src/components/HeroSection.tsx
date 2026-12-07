import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

interface HeroSectionProps {
  totalCount: number;
  underTwentyCount: number;
  onExploreCatalog: () => void;
  onFilterUnderTwenty: () => void;
}

export function HeroSection({
  totalCount,
  underTwentyCount,
  onExploreCatalog,
  onFilterUnderTwenty,
}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="border-b border-slate-200 bg-white transition-colors duration-200 dark:border-zinc-800 dark:bg-zinc-900/50"
    >
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left copy column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="text-xs font-medium tracking-wider text-slate-500 uppercase dark:text-zinc-400">
              Architectural Deskware &amp; Everyday Objects
            </p>
            <h1
              style={{ textWrap: 'balance' }}
              className="font-display mt-3 text-[clamp(2.1rem,3.8vw,3.25rem)] leading-[1.1] font-bold tracking-tight text-slate-900 dark:text-zinc-100"
            >
              Tactile objects shaped for quiet focus.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-zinc-400">
              Small-batch desk tools, hand-thrown stoneware, and archival paper goods milled and
              fired for daily studio work. Inspect full material specs or filter everyday essentials
              under $20.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreCatalog}
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--accent-on-primary)',
                }}
                className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg px-5 py-2.5 text-sm font-semibold transition-all duration-150 hover:opacity-95 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
              >
                <span>Browse Catalog</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onFilterUnderTwenty}
                className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center whitespace-nowrap rounded-lg border border-slate-300 bg-transparent px-5 py-2.5 text-sm font-medium text-slate-800 transition-colors duration-150 hover:bg-slate-100 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                Shop Under $20
              </button>
            </div>
          </motion.div>

          {/* Right studio showcase image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-zinc-800 dark:bg-zinc-800">
              {!imgError ? (
                <img
                  src="/src/assets/images/product_walnut_riser_1796401862132.jpg"
                  alt="Solid American walnut monitor riser on a minimalist architectural desk"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[260px] flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-6 text-center dark:from-zinc-800 dark:to-zinc-900">
                  <span className="font-display text-sm font-semibold text-slate-700 dark:text-zinc-300">
                    Atelier Desk Collection
                  </span>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-5">
                <p className="text-xs font-medium tracking-wide text-white/80">
                  Featured Deskware · Portland Workshop
                </p>
                <p className="font-display mt-0.5 text-base font-semibold text-white">
                  Solid Walnut Monitor Riser — <span className="font-mono tabular-nums">$118.00</span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column summary strip below hero split */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-slate-200 pt-6 md:grid-cols-4 dark:border-zinc-800">
          <div>
            <p className="font-mono text-xl font-semibold tabular-nums text-slate-900 dark:text-zinc-100">
              {totalCount}
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
              Catalog Objects
            </p>
          </div>
          <div>
            <p className="font-mono text-xl font-semibold tabular-nums text-slate-900 dark:text-zinc-100">
              {underTwentyCount}
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
              Essentials Under $20
            </p>
          </div>
          <div>
            <p className="font-mono text-xl font-semibold tabular-nums text-slate-900 dark:text-zinc-100">
              $11 – $145
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
              Studio Price Range
            </p>
          </div>
          <div>
            <p className="font-mono text-xl font-semibold tabular-nums text-slate-900 dark:text-zinc-100">
              $75+
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
              Complimentary Shipping
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
