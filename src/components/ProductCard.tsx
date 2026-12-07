import { Check, ChevronDown, Package, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { Product } from '../types/catalog';

interface ProductCardProps {
  product: Product;
  index: number;
  isExpanded: boolean;
  onToggleDetails: (id: string) => void;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({
  product,
  index,
  isExpanded,
  onToggleDetails,
  onAddToCart,
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product);
    setJustAdded(true);
    window.setTimeout(() => {
      setJustAdded(false);
    }, 1200);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{
        duration: 0.24,
        delay: Math.min(index * 0.04, 0.2),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
    >
      {/* 4:3 Studio Product Photography */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-zinc-800">
        {!imgError ? (
          <img
            src={product.image}
            alt={product.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-100 to-slate-200 p-6 text-center dark:from-zinc-800 dark:to-zinc-900">
            <Package className="h-7 w-7 text-slate-400 dark:text-zinc-500" aria-hidden="true" />
            <span className="font-display text-sm font-medium text-slate-600 dark:text-zinc-300">
              {product.name}
            </span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        {/* Unboxed Metadata (Zero-Pill Rule) */}
        <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-slate-500 uppercase dark:text-zinc-400">
          <span>{product.category}</span>
          <span aria-hidden="true">·</span>
          <span>{product.availability}</span>
          {product.price < 20 && (
            <>
              <span aria-hidden="true">·</span>
              <span style={{ color: 'var(--accent-text)' }}>Under $20</span>
            </>
          )}
        </div>

        {/* Product Name & Price Baseline */}
        <div className="mt-2 flex items-baseline justify-between gap-3">
          <h3 className="font-display text-base font-semibold leading-snug text-slate-900 dark:text-zinc-100">
            {product.name}
          </h3>
          <span className="font-mono shrink-0 text-[15px] font-medium tabular-nums text-slate-900 dark:text-zinc-100">
            ${product.price.toFixed(2)}
          </span>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
          {product.shortDescription}
        </p>

        {/* Expandable Details Panel */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              key="details"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 border-t border-slate-200 pt-4 dark:border-zinc-800"
            >
              <p className="text-sm leading-relaxed text-slate-700 dark:text-zinc-300">
                {product.fullDescription}
              </p>

              <dl className="mt-4 divide-y divide-slate-100 text-xs dark:divide-zinc-800">
                <div className="flex items-start justify-between gap-3 py-2">
                  <dt className="text-slate-500 dark:text-zinc-400">Material</dt>
                  <dd className="text-right font-medium text-slate-800 dark:text-zinc-200">
                    {product.details.material}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3 py-2">
                  <dt className="text-slate-500 dark:text-zinc-400">Dimensions</dt>
                  <dd className="font-mono text-right tabular-nums text-slate-800 dark:text-zinc-200">
                    {product.details.dimensions}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3 py-2">
                  <dt className="text-slate-500 dark:text-zinc-400">Weight</dt>
                  <dd className="font-mono text-right tabular-nums text-slate-800 dark:text-zinc-200">
                    {product.details.weight}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3 py-2">
                  <dt className="text-slate-500 dark:text-zinc-400">Origin</dt>
                  <dd className="text-right font-medium text-slate-800 dark:text-zinc-200">
                    {product.details.origin}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3 py-2">
                  <dt className="text-slate-500 dark:text-zinc-400">Care</dt>
                  <dd className="text-right text-slate-700 dark:text-zinc-300">
                    {product.details.care}
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3 py-2">
                  <dt className="text-slate-500 dark:text-zinc-400">SKU</dt>
                  <dd className="font-mono text-right tabular-nums text-slate-600 dark:text-zinc-400">
                    {product.details.sku}
                  </dd>
                </div>
              </dl>

              <ul className="mt-3 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600 dark:border-zinc-800 dark:text-zinc-400">
                {product.details.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      style={{ color: 'var(--accent-text)' }}
                      className="mt-0.5 select-none"
                      aria-hidden="true"
                    >
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Row */}
        <div className="mt-auto flex items-center gap-2.5 pt-5">
          <button
            type="button"
            onClick={() => onToggleDetails(product.id)}
            aria-expanded={isExpanded}
            className="inline-flex min-h-[40px] flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors duration-150 hover:bg-slate-100 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] dark:border-zinc-700 dark:bg-zinc-800/70 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <span>{isExpanded ? 'Hide details' : 'Show details'}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                isExpanded ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={handleAdd}
            style={{
              backgroundColor: justAdded ? '#059669' : 'var(--accent-primary)',
              color: 'var(--accent-on-primary)',
            }}
            className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-all duration-150 hover:opacity-95 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add to Bag</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
