package com.orderx.pay.dto;

import lombok.Data;

import java.math.BigDecimal;

@Data
public class PayCreateDTO {
    private Long orderId;
    private Long userId;
    private BigDecimal amount;
    private String payMethod;
}
