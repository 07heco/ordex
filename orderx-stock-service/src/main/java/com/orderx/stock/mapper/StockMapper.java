package com.orderx.stock.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.orderx.stock.entity.Stock;
import org.apache.ibatis.annotations.Param;

public interface StockMapper extends BaseMapper<Stock> {
    /**
     * 锁定库存
     */
    int lockStock(@Param("productId") Long productId, @Param("quantity") Integer quantity);

    /**
     * 解锁库存
     */
    int unlockStock(@Param("productId") Long productId, @Param("quantity") Integer quantity);

    /**
     * 减少库存
     */
    int reduceStock(@Param("productId") Long productId, @Param("quantity") Integer quantity);

    /**
     * 根据商品ID查询库存
     */
    Stock selectByProductId(@Param("productId") Long productId);
}