import { get, post } from '../utils/request';
import { Coupon, CouponTemplate } from '../types';

export const couponApi = {
  getAvailableTemplates: () => {
    return get<CouponTemplate[]>('/api/coupon-templates/status/ACTIVE');
  },
  getCouponsByUserId: (userId: number) => {
    return get<Coupon[]>(`/api/coupons/user/${userId}`);
  },
  receiveCoupon: (userId: number, templateId: number) => {
    return post('/api/coupons/receive', { userId, templateId });
  },
};