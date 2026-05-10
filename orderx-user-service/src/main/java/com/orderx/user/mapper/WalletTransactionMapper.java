package com.orderx.user.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.orderx.user.entity.WalletTransaction;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface WalletTransactionMapper extends BaseMapper<WalletTransaction> {
}