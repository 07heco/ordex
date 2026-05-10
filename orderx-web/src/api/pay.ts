import { get } from '../utils/request';
import { Pay } from '../types';

export const getPayById = (id: number) => {
  return get<Pay>(`/api/pay/id/${id}`);
};

export const getPayByOrderId = (orderId: number) => {
  return get<Pay>(`/api/pay/order/${orderId}`);
};

export const getPaysByUserId = (userId: number) => {
  return get<Pay[]>(`/api/pay/user/${userId}`);
};
