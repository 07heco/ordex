package com.orderx.stock.dto;

import lombok.Data;

@Data
public class StockUpdateDTO {
    private Long id;
    private Integer quantity;
}