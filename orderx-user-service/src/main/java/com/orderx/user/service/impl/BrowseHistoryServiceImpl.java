package com.orderx.user.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.orderx.user.entity.BrowseHistory;
import com.orderx.user.mapper.BrowseHistoryMapper;
import com.orderx.user.service.BrowseHistoryService;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;

@Service
public class BrowseHistoryServiceImpl extends ServiceImpl<BrowseHistoryMapper, BrowseHistory> implements BrowseHistoryService {

    @Override
    public void addBrowseHistory(Long userId, Long productId) {
        // 先删除该用户对该商品的历史记录，避免重复
        QueryWrapper<BrowseHistory> queryWrapper = new QueryWrapper<>();
        queryWrapper.eq("user_id", userId);
        queryWrapper.eq("product_id", productId);
        baseMapper.delete(queryWrapper);

        // 添加新的浏览记录
        BrowseHistory history = new BrowseHistory();
        history.setUserId(userId);
        history.setProductId(productId);
        history.setBrowseTime(new Date());
        baseMapper.insert(history);
    }

    @Override
    public List<BrowseHistory> getBrowseHistoryByUserId(Long userId, int page, int size) {
        QueryWrapper<BrowseHistory> queryWrapper = new QueryWrapper<>();
        queryWrapper.eq("user_id", userId);
        queryWrapper.orderByDesc("browse_time");
        queryWrapper.last("LIMIT " + (page - 1) * size + ", " + size);
        return baseMapper.selectList(queryWrapper);
    }

    @Override
    public void clearBrowseHistory(Long userId) {
        QueryWrapper<BrowseHistory> queryWrapper = new QueryWrapper<>();
        queryWrapper.eq("user_id", userId);
        baseMapper.delete(queryWrapper);
    }
}