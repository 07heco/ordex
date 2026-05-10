package com.orderx.user.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.orderx.user.entity.Favorite;
import com.orderx.user.mapper.FavoriteMapper;
import com.orderx.user.service.FavoriteService;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;

@Service
public class FavoriteServiceImpl extends ServiceImpl<FavoriteMapper, Favorite> implements FavoriteService {

    @Override
    public boolean addFavorite(Long userId, Long productId) {
        QueryWrapper<Favorite> queryWrapper = new QueryWrapper<>();
        queryWrapper.eq("user_id", userId);
        queryWrapper.eq("product_id", productId);
        if (baseMapper.selectOne(queryWrapper) != null) {
            return false;
        }

        Favorite favorite = new Favorite();
        favorite.setUserId(userId);
        favorite.setProductId(productId);
        favorite.setCreateTime(new Date());
        return baseMapper.insert(favorite) > 0;
    }

    @Override
    public boolean removeFavorite(Long userId, Long productId) {
        QueryWrapper<Favorite> queryWrapper = new QueryWrapper<>();
        queryWrapper.eq("user_id", userId);
        queryWrapper.eq("product_id", productId);
        return baseMapper.delete(queryWrapper) > 0;
    }

    @Override
    public List<Favorite> getFavoritesByUserId(Long userId, int page, int size) {
        QueryWrapper<Favorite> queryWrapper = new QueryWrapper<>();
        queryWrapper.eq("user_id", userId);
        queryWrapper.orderByDesc("create_time");
        queryWrapper.last("LIMIT " + (page - 1) * size + ", " + size);
        return baseMapper.selectList(queryWrapper);
    }

    @Override
    public boolean isFavorite(Long userId, Long productId) {
        QueryWrapper<Favorite> queryWrapper = new QueryWrapper<>();
        queryWrapper.eq("user_id", userId);
        queryWrapper.eq("product_id", productId);
        return baseMapper.selectOne(queryWrapper) != null;
    }
}