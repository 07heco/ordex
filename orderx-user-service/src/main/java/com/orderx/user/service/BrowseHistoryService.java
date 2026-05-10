package com.orderx.user.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.orderx.user.entity.BrowseHistory;

import java.util.List;

public interface BrowseHistoryService extends IService<BrowseHistory> {
    void addBrowseHistory(Long userId, Long productId);
    List<BrowseHistory> getBrowseHistoryByUserId(Long userId, int page, int size);
    void clearBrowseHistory(Long userId);
}