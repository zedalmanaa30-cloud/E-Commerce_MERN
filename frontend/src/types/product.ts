export interface ProductColor {
  key: string;
  label: string;
  hex: string;
}

export interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  stock: number;
  images: Record<string, string>;
  colors: ProductColor[];
  sizes: string[];
}
