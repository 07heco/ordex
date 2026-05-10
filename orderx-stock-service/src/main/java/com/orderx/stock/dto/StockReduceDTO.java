package com.orderx.stock.dto;

import lombok.Data;

@Data
public class StockReduceDTO {
    private Long productId;
    private Integer quantity;
    private String orderNo;
}