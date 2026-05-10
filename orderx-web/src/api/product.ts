import { get } from '../utils/request';
import { Product, FlashSaleProduct } from '../types';

export const getProducts = (page: number = 1, size: number = 10) => {
  return get<Product[]>('/api/product/list', { params: { page, size } });
};

export const getProductById = (id: number) => {
  return get<Product>(`/api/product/get/${id}`);
};

export const getProductsByCategory = (category: string) => {
  return get<Product[]>(`/api/product/category/${category}`);
};

export const getProductsByBrand = (brand: string) => {
  return get<Product[]>(`/api/product/brand/${brand}`);
};

export const searchProducts = (keyword: string) => {
  return get<Product[]>('/api/product/search', { params: { keyword } });
};

export const getHotProducts = () => {
  return get<Product[]>('/api/product/hot');
};

export const getNewProducts = () => {
  return get<Product[]>('/api/product/new');
};

export const getFlashSaleProducts = () => {
  return get<FlashSaleProduct[]>('/api/product/flash-sale');
};

export const getCategories = () => {
  return get<string[]>('/api/product/categories');
};

export const getBrands = () => {
  return get<string[]>('/api/product/brands');
};

export const productApi = {
  getProductById,
  getProducts,
  getProductsByCategory,
  getProductsByBrand,
  searchProducts,
  getHotProducts,
  getNewProducts,
  getFlashSaleProducts,
  getCategories,
  getBrands
};
