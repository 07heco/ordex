package com.orderx.wallet.service;

import com.orderx.wallet.dto.WalletPayDTO;
import com.orderx.wallet.dto.WalletRechargeDTO;
import com.orderx.wallet.vo.WalletVO;
import com.orderx.wallet.vo.WalletTransactionVO;

import java.math.BigDecimal;
import java.util.List;

public interface WalletService {
    WalletVO getWalletByUserId(Long userId);
    WalletVO recharge(WalletRechargeDTO rechargeDTO);
    boolean pay(WalletPayDTO payDTO);
    List<WalletTransactionVO> getTransactionsByUserId(Long userId);
    List<WalletTransactionVO> getTransactionsByWalletId(Long walletId);
    BigDecimal getAvailableBalance(Long userId);
}