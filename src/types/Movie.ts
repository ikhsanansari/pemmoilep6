// src/types/Movie.ts
export interface Movie {
  id: number;
  title: string;
  rating: number;
  image: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  brand?: string;
  stock: number;
  images: string[];
}

export interface ApiProduct {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  thumbnail: string;
  images: string[];
}

export interface ApiResponse {
  products: ApiProduct[];
  total: number;
  skip: number;
  limit: number;
}