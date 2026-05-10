package com.orderx.wallet.dto;

import lombok.Data;

import java.math.BigDecimal;

@Data
public class WalletPayDTO {
    private Long userId;
    private BigDecimal amount;
    private String orderNo;
    private String remark;
}