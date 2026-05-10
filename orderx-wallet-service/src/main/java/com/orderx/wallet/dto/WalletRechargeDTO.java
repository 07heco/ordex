package com.orderx.wallet.dto;

import lombok.Data;

import java.math.BigDecimal;

@Data
public class WalletRechargeDTO {
    private Long userId;
    private BigDecimal amount;
    private String remark;
}