package com.orderx.wallet.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.orderx.wallet.entity.Wallet;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface WalletMapper extends BaseMapper<Wallet> {
    Wallet selectByUserId(Long userId);
    int updateBalance(Long walletId, java.math.BigDecimal amount);
    int freezeBalance(Long walletId, java.math.BigDecimal amount);
    int unfreezeBalance(Long walletId, java.math.BigDecimal amount);
}