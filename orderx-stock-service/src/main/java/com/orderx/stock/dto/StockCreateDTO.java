package com.orderx.stock.dto;

import lombok.Data;

@Data
public class StockCreateDTO {
    private Long productId;
    private Integer quantity;
}