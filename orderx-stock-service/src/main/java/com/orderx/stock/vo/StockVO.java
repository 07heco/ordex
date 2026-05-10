package com.orderx.stock.vo;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class StockVO {
    private Long id;
    private Long productId;
    private Integer quantity;
    private Integer lockedQuantity;
    private Integer availableQuantity;
    private LocalDateTime createTime;
    private LocalDateTime updateTime;
}