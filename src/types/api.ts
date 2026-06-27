export interface Product {
  id: number;
  slug: string;
  name: string;
  category: number;
  description: string;
  long_description: string;
  ingredients: string;
  how_to_use: string;
  benefits: string[];
  price: number;
  promo_price: number | null;
  stock: number;
  main_image: string;
  gallery: string[];
  active: boolean;
  is_new?: boolean;
  is_premium?: boolean;
  created_at: string;
}

export interface Category {
  id: number;
  slug: string;
  name_pt: string;
  name_de: string;
  translations: Record<string, string>;
  line: number;
  icon: string;
  active: boolean;
  order: number;
}

export interface ProductLine {
  id: number;
  slug: string;
  name: string;
  translations: Record<string, string>;
  description: string;
  is_active: boolean;
  is_public: boolean;
  order: number;
}

export interface SiteContent {
  [key: string]: {
    pt: string;
    de: string;
    en: string;
  };
}

export interface Customer {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postal_code: string;
  country: string;
  notes?: string;
}

export interface OrderItem {
  product_id: number;
  product_name: string;
  quantity: number;
  unit_price: number;
}

export interface OrderPayload {
  customer: Customer;
  items: OrderItem[];
  language: 'pt' | 'en' | 'de';
  total: number;
}

export interface OrderResponse {
  order_number: string;
}