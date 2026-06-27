import type { Product, Category, ProductLine, SiteContent, OrderPayload, OrderResponse } from '@/types/api';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

interface FetchOptions {
  method?: string;
  headers?: Record<string, string>;
  body?: string;
}

async function fetchJson<T>(url: string, options?: FetchOptions): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${res.statusText}`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  getProducts(): Promise<Product[]> {
    return fetchJson<Product[]>('/products/');
  },

  getProduct(slug: string): Promise<Product> {
    return fetchJson<Product>(`/products/${slug}/`);
  },

  getCategories(): Promise<Category[]> {
    return fetchJson<Category[]>('/product-categories/');
  },

  getProductLines(): Promise<ProductLine[]> {
    return fetchJson<ProductLine[]>('/product-lines/?brand=1');
  },

  getSiteContent(): Promise<SiteContent> {
    return fetchJson<SiteContent>('/site-content/');
  },

  createOrder(payload: OrderPayload): Promise<OrderResponse> {
    return fetchJson<OrderResponse>('/orders/', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
};