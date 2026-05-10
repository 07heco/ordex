package com.orderx.wallet.vo;

import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
public class WalletTransactionVO {
    private Long id;
    private Long userId;
    private Long walletId;
    private String transactionType;
    private BigDecimal amount;
    private BigDecimal balanceBefore;
    private BigDecimal balanceAfter;
    private String orderNo;
    private String status;
    private String remark;
    private LocalDateTime createTime;
}