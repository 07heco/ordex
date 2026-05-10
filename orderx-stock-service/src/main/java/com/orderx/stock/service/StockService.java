package com.orderx.stock.service;

import com.orderx.stock.dto.StockCreateDTO;
import com.orderx.stock.dto.StockLockDTO;
import com.orderx.stock.dto.StockReduceDTO;
import com.orderx.stock.dto.StockUnlockDTO;
import com.orderx.stock.dto.StockUpdateDTO;
import com.orderx.stock.vo.StockVO;

import java.util.List;

public interface StockService {
    /**
     * 创建库存
     */
    StockVO createStock(StockCreateDTO stockCreateDTO);

    /**
     * 更新库存
     */
    StockVO updateStock(StockUpdateDTO stockUpdateDTO);

    /**
     * 根据ID查询库存
     */
    StockVO getStockById(Long id);

    /**
     * 根据商品ID查询库存
     */
    StockVO getStockByProductId(Long productId);

    /**
     * 查询所有库存
     */
    List<StockVO> listStocks();

    /**
     * 锁定库存
     */
    boolean lockStock(StockLockDTO stockLockDTO);

    /**
     * 解锁库存
     */
    boolean unlockStock(StockUnlockDTO stockUnlockDTO);

    /**
     * 减少库存
     */
    boolean reduceStock(StockReduceDTO stockReduceDTO);
}