import { get, post } from '../utils/request';
import { Order, OrderCreateDTO } from '../types';

export const createOrder = (data: OrderCreateDTO) => {
  return post<Order>('/api/order/create', data);
};

export const getOrderById = (id: number) => {
  return get<Order>(`/api/order/get/${id}`);
};

export const getOrdersByUserId = (userId: number) => {
  return get<Order[]>(`/api/order/list/${userId}`);
};

export const cancelOrder = (id: number) => {
  return post<Order>(`/api/order/cancel/${id}`);
};

export const payOrder = (id: number, paymentMethod: string) => {
  return post<Order>(`/api/order/pay/${id}`, null, { params: { paymentMethod } });
};
