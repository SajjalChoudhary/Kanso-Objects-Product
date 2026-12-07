/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CatalogToolbar } from './components/CatalogToolbar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MaterialsSection } from './components/MaterialsSection';
import { ProductCard } from './components/ProductCard';
import { PRODUCTS } from './data/products';
import {
  AccentTheme,
  CartItem,
  Product,
  ProductCategory,
  SortOption,
  ThemeMode,
} from './types/catalog';

export default function App() {
  const [underTwentyOnly, setUnderTwentyOnly] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const [themeMode, setThemeMode] = useState<ThemeMode>('light');
  const [accentTheme, setAccentTheme] = useState<AccentTheme>('cobalt');

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Sync light/dark class and accent dataset onto <html>
  useEffect(() => {
    const root = document.documentElement;
    if (themeMode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.setAttribute('data-accent', accentTheme);
  }, [themeMode, accentTheme]);

  const underTwentyCount = useMemo(
    () => PRODUCTS.filter((product) => product.price < 20).length,
    [],
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (underTwentyOnly && product.price >= 20) return false;
      if (selectedCategory !== 'All' && product.category !== selectedCategory) return false;
      if (query) {
        const haystack =
          `${product.name} ${product.category} ${product.shortDescription} ${product.details.material}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [underTwentyOnly, selectedCategory, searchQuery, sortBy]);

  const cartCount = useMemo(
    () => cartItems.reduce((total, item) => total + item.quantity, 0),
    [cartItems],
  );

  const handleToggleDetails = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateCartQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const scrollToCatalog = () => {
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleActivateAllCatalog = () => {
    setUnderTwentyOnly(false);
    setSelectedCategory('All');
    scrollToCatalog();
  };

  const handleActivateUnderTwenty = () => {
    setUnderTwentyOnly(true);
    setSelectedCategory('All');
    scrollToCatalog();
  };

  const handleResetFilters = () => {
    setUnderTwentyOnly(false);
    setSelectedCategory('All');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-zinc-950 dark:text-zinc-100">
        <Header
          cartCount={cartCount}
          onOpenCart={() => setIsCartOpen(true)}
          onSelectAllCatalog={handleActivateAllCatalog}
          onSelectUnderTwenty={handleActivateUnderTwenty}
        />

        <main>
          <HeroSection
            totalCount={PRODUCTS.length}
            underTwentyCount={underTwentyCount}
            onExploreCatalog={scrollToCatalog}
            onFilterUnderTwenty={handleActivateUnderTwenty}
          />

          <section id="catalog" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <CatalogToolbar
              underTwentyOnly={underTwentyOnly}
              onToggleUnderTwenty={setUnderTwentyOnly}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              sortBy={sortBy}
              onSortChange={setSortBy}
              themeMode={themeMode}
              onToggleThemeMode={() =>
                setThemeMode((prev) => (prev === 'light' ? 'dark' : 'light'))
              }
              accentTheme={accentTheme}
              onSelectAccentTheme={setAccentTheme}
              totalCount={PRODUCTS.length}
              underTwentyCount={underTwentyCount}
              filteredCount={filteredProducts.length}
            />

            {filteredProducts.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-16 text-center dark:border-zinc-800 dark:bg-zinc-900"
              >
                <p className="font-display text-lg font-semibold text-slate-900 dark:text-zinc-100">
                  No matching objects found
                </p>
                <p className="mt-1.5 max-w-md text-sm text-slate-600 dark:text-zinc-400">
                  No products match your current price, category, or search criteria. Reset filters
                  to view all studio items.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    color: 'var(--accent-on-primary)',
                  }}
                  className="mt-5 inline-flex min-h-[40px] cursor-pointer items-center rounded-lg px-4 py-2 text-xs font-semibold transition-opacity hover:opacity-95"
                >
                  Reset All Filters
                </button>
              </motion.div>
            ) : (
              <motion.div
                layout
                className="grid grid-cols-1 items-start gap-7 md:grid-cols-2 lg:grid-cols-3"
              >
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      index={index}
                      isExpanded={Boolean(expandedIds[product.id])}
                      onToggleDetails={handleToggleDetails}
                      onAddToCart={handleAddToCart}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </section>

          <MaterialsSection />
        </main>

        <Footer
          onSelectAllCatalog={handleActivateAllCatalog}
          onSelectUnderTwenty={handleActivateUnderTwenty}
        />

        <CartDrawer
          isOpen={isCartOpen}
          items={cartItems}
          onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={handleUpdateCartQuantity}
          onRemoveItem={handleRemoveCartItem}
          onClearCart={handleClearCart}
        />
      </div>
    </MotionConfig>
  );
}
