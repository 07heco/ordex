import request from '../utils/request';

// 浏览历史相关API
export const historyApi = {
  // 添加浏览历史
  addBrowseHistory: (userId: number, productId: number) => {
    return request.post('/api/user/profile/history/add', { userId, productId });
  },

  // 获取浏览历史列表
  getBrowseHistory: (userId: number, page: number = 1, size: number = 20) => {
    return request.get('/api/user/profile/history/list', { params: { userId, page, size } });
  },

  // 清空浏览历史
  clearBrowseHistory: (userId: number) => {
    return request.post('/api/user/profile/history/clear', { userId });
  },
};