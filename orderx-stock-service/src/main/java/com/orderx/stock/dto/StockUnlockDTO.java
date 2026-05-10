package com.orderx.stock.dto;

import lombok.Data;

@Data
public class StockUnlockDTO {
    private Long productId;
    private Integer quantity;
    private String orderNo;
}