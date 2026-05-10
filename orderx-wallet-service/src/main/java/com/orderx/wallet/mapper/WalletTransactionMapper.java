package com.orderx.wallet.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.orderx.wallet.entity.WalletTransaction;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface WalletTransactionMapper extends BaseMapper<WalletTransaction> {
    List<WalletTransaction> selectByUserId(Long userId);
    List<WalletTransaction> selectByWalletId(Long walletId);
}