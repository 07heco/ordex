import request from '../utils/request';

export const favoriteApi = {
  addFavorite: (userId: number, productId: number) => {
    return request.post('/api/user/profile/favorite/add', null, { 
      params: { userId, productId } 
    });
  },
  removeFavorite: (userId: number, productId: number) => {
    return request.post('/api/user/profile/favorite/remove', null, { 
      params: { userId, productId } 
    });
  },
  getFavorites: (userId: number, page: number = 1, size: number = 10) => {
    return request.get('/api/user/profile/favorite/list', { 
      params: { userId, page, size } 
    });
  },
  checkFavorite: (userId: number, productId: number) => {
    return request.get('/api/user/profile/favorite/check', { 
      params: { userId, productId } 
    });
  },
};
