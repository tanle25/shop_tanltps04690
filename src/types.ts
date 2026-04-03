export type ProductType = 'simple' | 'variable';

export interface ProductAttribute {
  name: string;
  options: string[];
}

export interface ProductVariant {
  id: string;
  attributes: Record<string, string>;
  price: number;
  salePrice?: number;
  sku: string;
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  type: ProductType;
  category: string;
  price: number;
  salePrice?: number;
  description: string;
  shortDescription: string;
  thumbnail: string;
  gallery: string[];
  sku: string;
  stock: number;
  status: 'active' | 'draft' | 'out_of_stock';
  attributes?: ProductAttribute[];
  variants?: ProductVariant[];
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  thumbnail: string;
  category: string;
  author: string;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image?: string;
}

export interface DashboardStats {
  totalOrders: number;
  totalProducts: number;
  totalPosts: number;
  totalRevenue: number;
  recentOrders: any[];
}
