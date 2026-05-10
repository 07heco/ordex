import { get } from '../utils/request';
import { Stock } from '../types';

export const getStockByProductId = (productId: number) => {
  return get<Stock>(`/api/stock/product/${productId}`);
};
