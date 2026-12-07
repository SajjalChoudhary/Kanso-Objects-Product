import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { CartItem } from '../types/catalog';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

const FREE_SHIPPING_THRESHOLD = 75;

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [confirmedTotal, setConfirmedTotal] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const shippingFee = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 8;
  const total = subtotal + shippingFee;

  const handleCheckout = () => {
    setConfirmedTotal(total);
    setOrderConfirmed(true);
    onClearCart();
  };

  const handleClose = () => {
    setOrderConfirmed(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Bag">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 bg-slate-950/45 backdrop-blur-xs"
          />

          {/* Drawer Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-zinc-800">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 text-slate-700 dark:text-zinc-300" aria-hidden="true" />
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-zinc-100">
                  Shopping Bag
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close shopping bag"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {orderConfirmed ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <CheckCircle2
                    style={{ color: 'var(--accent-primary)' }}
                    className="h-11 w-11"
                    aria-hidden="true"
                  />
                  <h3 className="font-display mt-4 text-lg font-semibold text-slate-900 dark:text-zinc-100">
                    Order #AT-1042 Confirmed
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-slate-600 dark:text-zinc-400">
                    Your objects are being prepared for dispatch. Total charged:{' '}
                    <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-zinc-100">
                      ${confirmedTotal.toFixed(2)}
                    </span>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    style={{
                      backgroundColor: 'var(--accent-primary)',
                      color: 'var(--accent-on-primary)',
                    }}
                    className="mt-6 inline-flex min-h-[42px] cursor-pointer items-center rounded-lg px-5 py-2 text-sm font-semibold transition-opacity hover:opacity-95"
                  >
                    Continue Browsing
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="h-10 w-10 text-slate-300 dark:text-zinc-700" aria-hidden="true" />
                  <p className="font-display mt-4 text-base font-semibold text-slate-900 dark:text-zinc-100">
                    Your bag is empty
                  </p>
                  <p className="mt-1.5 max-w-xs text-sm text-slate-500 dark:text-zinc-400">
                    Add deskware, ceramics, or stationery objects from the catalog to get started.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  {/* Free Shipping Progress */}
                  <div className="border-b border-slate-200 pb-4 dark:border-zinc-800">
                    <p className="text-xs font-medium text-slate-600 dark:text-zinc-400">
                      {remainingForFreeShipping > 0 ? (
                        <>
                          Add{' '}
                          <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-zinc-100">
                            ${remainingForFreeShipping.toFixed(2)}
                          </span>{' '}
                          more for complimentary shipping
                        </>
                      ) : (
                        'Complimentary studio shipping unlocked'
                      )}
                    </p>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-zinc-800">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${progressPct}%`,
                          backgroundColor: 'var(--accent-primary)',
                        }}
                      />
                    </div>
                  </div>

                  {/* Line Items */}
                  <ul className="divide-y divide-slate-200 dark:divide-zinc-800">
                    {items.map(({ product, quantity }) => (
                      <li key={product.id} className="flex gap-4 py-4">
                        <img
                          src={product.image}
                          alt={product.imageAlt}
                          referrerPolicy="no-referrer"
                          className="h-20 w-24 shrink-0 rounded-lg border border-slate-200 object-cover dark:border-zinc-800"
                        />
                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-display text-sm font-semibold text-slate-900 dark:text-zinc-100">
                                {product.name}
                              </p>
                              <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
                                {product.category}
                              </p>
                            </div>
                            <span className="font-mono text-sm font-medium tabular-nums text-slate-900 dark:text-zinc-100">
                              ${(product.price * quantity).toFixed(2)}
                            </span>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-lg border border-slate-200 dark:border-zinc-700">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(product.id, -1)}
                                aria-label={`Decrease quantity of ${product.name}`}
                                className="flex h-8 w-8 cursor-pointer items-center justify-center text-slate-600 hover:bg-slate-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="font-mono w-8 text-center text-xs font-medium tabular-nums text-slate-900 dark:text-zinc-100">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(product.id, 1)}
                                aria-label={`Increase quantity of ${product.name}`}
                                className="flex h-8 w-8 cursor-pointer items-center justify-center text-slate-600 hover:bg-slate-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemoveItem(product.id)}
                              aria-label={`Remove ${product.name} from bag`}
                              className="inline-flex cursor-pointer items-center gap-1 text-xs text-slate-500 transition-colors hover:text-red-600 dark:text-zinc-400 dark:hover:text-red-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Footer Summary */}
            {items.length > 0 && !orderConfirmed && (
              <div className="border-t border-slate-200 bg-slate-50 px-6 py-5 dark:border-zinc-800 dark:bg-zinc-950/60">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-slate-600 dark:text-zinc-400">
                    <span>Subtotal</span>
                    <span className="font-mono tabular-nums text-slate-900 dark:text-zinc-100">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-zinc-400">
                    <span>Shipping</span>
                    <span className="font-mono tabular-nums text-slate-900 dark:text-zinc-100">
                      {shippingFee === 0 ? 'Free' : `$${shippingFee.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-semibold text-slate-900 dark:border-zinc-800 dark:text-zinc-100">
                    <span>Total</span>
                    <span className="font-mono tabular-nums">${total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    color: 'var(--accent-on-primary)',
                  }}
                  className="mt-4 flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-95 active:scale-[0.99]"
                >
                  Place Order
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
