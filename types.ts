export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  size: string;
  condition: string;
  images: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export type ViewState = 'HOME' | 'PRODUCT_DETAILS' | 'CART' | 'CHECKOUT' | 'ADMIN' | 'REVIEWS';

export const COD_FEE = 300;
export const FREE_DELIVERY_THRESHOLD = 5000;
export const FORMSPREE_LINK = "https://formspree.io/f/xzdvnwjj";