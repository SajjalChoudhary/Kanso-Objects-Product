export type ProductCategory = 'Deskware' | 'Tabletop' | 'Paper';

export interface ProductDetails {
  sku: string;
  material: string;
  dimensions: string;
  weight: string;
  origin: string;
  care: string;
  highlights: string[];
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: ProductCategory;
  availability: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  details: ProductDetails;
}

export type ThemeMode = 'light' | 'dark';

export type AccentTheme = 'cobalt' | 'emerald' | 'amber' | 'crimson';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export interface CartItem {
  product: Product;
  quantity: number;
}
