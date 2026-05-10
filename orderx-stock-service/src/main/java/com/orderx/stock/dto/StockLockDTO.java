package com.orderx.stock.dto;

import lombok.Data;

@Data
public class StockLockDTO {
    private Long productId;
    private Integer quantity;
    private String orderNo;
}