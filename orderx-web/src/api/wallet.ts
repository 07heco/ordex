import request from '../utils/request';

// 钱包相关API
export const walletApi = {
  // 获取钱包信息
  getWallet: (userId: number) => {
    return request.get(`/api/user/profile/wallet`, { params: { userId } });
  },

  // 充值
  recharge: (data: {
    userId: number;
    amount: number;
    remark?: string;
  }) => {
    return request.post('/api/user/profile/wallet/recharge', data);
  },

  // 支付
  pay: (data: {
    userId: number;
    amount: number;
    orderNo: string;
    remark?: string;
  }) => {
    return request.post('/api/user/profile/wallet/pay', data);
  },

  // 获取交易记录
  getTransactions: (userId: number, page: number = 1, size: number = 10) => {
    return request.get(`/api/user/profile/wallet/transactions`, { params: { userId, page, size } });
  },

  // 获取余额
  getBalance: (userId: number) => {
    return request.get(`/api/user/profile/wallet`, { params: { userId } });
  },
};
