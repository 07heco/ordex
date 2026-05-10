package com.orderx.user.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.orderx.user.entity.Favorite;

import java.util.List;

public interface FavoriteService extends IService<Favorite> {
    boolean addFavorite(Long userId, Long productId);
    boolean removeFavorite(Long userId, Long productId);
    List<Favorite> getFavoritesByUserId(Long userId, int page, int size);
    boolean isFavorite(Long userId, Long productId);
}