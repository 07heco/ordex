package com.orderx.stock.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.orderx.common.exception.BusinessException;
import com.orderx.common.utils.CacheUtil;
import com.orderx.stock.dto.StockCreateDTO;
import com.orderx.stock.dto.StockLockDTO;
import com.orderx.stock.dto.StockReduceDTO;
import com.orderx.stock.dto.StockUnlockDTO;
import com.orderx.stock.dto.StockUpdateDTO;
import com.orderx.stock.entity.Stock;
import com.orderx.stock.mapper.StockMapper;
import com.orderx.stock.service.StockService;
import com.orderx.stock.vo.StockVO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;
import java.time.LocalDateTime;
import java.time.ZoneId;

@Service
@RequiredArgsConstructor
public class StockServiceImpl implements StockService {

    private final StockMapper stockMapper;
    private final CacheUtil cacheUtil;

    private static final String STOCK_CACHE_KEY_PREFIX = "stock:";

    @Override
    @Transactional
    public StockVO createStock(StockCreateDTO stockCreateDTO) {
        // 检查商品是否已有库存
        Stock existingStock = stockMapper.selectByProductId(stockCreateDTO.getProductId());
        if (existingStock != null) {
            throw new BusinessException("该商品已存在库存记录");
        }

        Stock stock = new Stock();
        stock.setProductId(stockCreateDTO.getProductId());
        stock.setQuantity(stockCreateDTO.getQuantity());
        stock.setLockedQuantity(0);
        stock.setAvailableQuantity(stockCreateDTO.getQuantity());

        stockMapper.insert(stock);
        StockVO stockVO = convertToVO(stock);
        // 缓存新创建的库存
        cacheUtil.put(STOCK_CACHE_KEY_PREFIX + stock.getProductId(), stockVO);
        return stockVO;
    }

    @Override
    @Transactional
    public StockVO updateStock(StockUpdateDTO stockUpdateDTO) {
        Stock stock = stockMapper.selectById(stockUpdateDTO.getId());
        if (stock == null) {
            throw new BusinessException("库存记录不存在");
        }

        int quantityDiff = stockUpdateDTO.getQuantity() - stock.getQuantity();
        stock.setQuantity(stockUpdateDTO.getQuantity());
        stock.setAvailableQuantity(stock.getAvailableQuantity() + quantityDiff);

        stockMapper.updateById(stock);
        StockVO stockVO = convertToVO(stock);
        // 更新缓存
        cacheUtil.put(STOCK_CACHE_KEY_PREFIX + stock.getProductId(), stockVO);
        return stockVO;
    }

    @Override
    public StockVO getStockById(Long id) {
        Stock stock = stockMapper.selectById(id);
        if (stock == null) {
            throw new BusinessException("库存记录不存在");
        }
        return convertToVO(stock);
    }

    @Override
    public StockVO getStockByProductId(Long productId) {
        // 先从缓存获取
        StockVO stockVO = cacheUtil.get(STOCK_CACHE_KEY_PREFIX + productId, StockVO.class);
        if (stockVO != null) {
            return stockVO;
        }

        // 缓存未命中，从数据库查询
        Stock stock = stockMapper.selectByProductId(productId);
        if (stock == null) {
            throw new BusinessException("库存记录不存在");
        }
        stockVO = convertToVO(stock);
        // 存入缓存
        cacheUtil.put(STOCK_CACHE_KEY_PREFIX + productId, stockVO);
        return stockVO;
    }

    @Override
    public List<StockVO> listStocks() {
        List<Stock> stocks = stockMapper.selectList(new QueryWrapper<>());
        return stocks.stream().map(this::convertToVO).collect(Collectors.toList());
    }

    @Override
    @Transactional
    public boolean lockStock(StockLockDTO stockLockDTO) {
        int result = stockMapper.lockStock(stockLockDTO.getProductId(), stockLockDTO.getQuantity());
        if (result > 0) {
            // 清除缓存
            cacheUtil.delete(STOCK_CACHE_KEY_PREFIX + stockLockDTO.getProductId());
        }
        return result > 0;
    }

    @Override
    @Transactional
    public boolean unlockStock(StockUnlockDTO stockUnlockDTO) {
        int result = stockMapper.unlockStock(stockUnlockDTO.getProductId(), stockUnlockDTO.getQuantity());
        if (result > 0) {
            // 清除缓存
            cacheUtil.delete(STOCK_CACHE_KEY_PREFIX + stockUnlockDTO.getProductId());
        }
        return result > 0;
    }

    @Override
    @Transactional
    public boolean reduceStock(StockReduceDTO stockReduceDTO) {
        int result = stockMapper.reduceStock(stockReduceDTO.getProductId(), stockReduceDTO.getQuantity());
        if (result > 0) {
            // 清除缓存
            cacheUtil.delete(STOCK_CACHE_KEY_PREFIX + stockReduceDTO.getProductId());
        }
        return result > 0;
    }

    private StockVO convertToVO(Stock stock) {
        StockVO stockVO = new StockVO();
        stockVO.setId(stock.getId());
        stockVO.setProductId(stock.getProductId());
        stockVO.setQuantity(stock.getQuantity());
        stockVO.setLockedQuantity(stock.getLockedQuantity());
        stockVO.setAvailableQuantity(stock.getAvailableQuantity());
        stockVO.setCreateTime(stock.getCreateTime() != null ? LocalDateTime.ofInstant(stock.getCreateTime().toInstant(), ZoneId.systemDefault()) : null);
        stockVO.setUpdateTime(stock.getUpdateTime() != null ? LocalDateTime.ofInstant(stock.getUpdateTime().toInstant(), ZoneId.systemDefault()) : null);
        return stockVO;
    }
}