package com.orderx.user.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.orderx.user.entity.Wallet;
import com.orderx.user.entity.WalletTransaction;

import java.math.BigDecimal;
import java.util.List;

public interface WalletService extends IService<Wallet> {
    Wallet getWalletByUserId(Long userId);
    boolean recharge(Long userId, BigDecimal amount, String remark);
    boolean pay(Long userId, BigDecimal amount, String orderNo, String remark);
    List<WalletTransaction> getTransactionsByUserId(Long userId, int page, int size);
}