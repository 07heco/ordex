package com.orderx.pay.vo;

import lombok.Data;

import java.math.BigDecimal;

@Data
public class PayVO {
    private Long id;
    private Long orderId;
    private Long userId;
    private BigDecimal amount;
    private String payMethod;
    private String payStatus;
    private String transactionId;
    private String createTime;
    private String updateTime;
}
