package com.orderx.user.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.orderx.user.entity.Wallet;
import com.orderx.user.entity.WalletTransaction;
import com.orderx.user.mapper.WalletMapper;
import com.orderx.user.mapper.WalletTransactionMapper;
import com.orderx.user.service.WalletService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

@Service
public class WalletServiceImpl extends ServiceImpl<WalletMapper, Wallet> implements WalletService {

    @Autowired
    private WalletTransactionMapper walletTransactionMapper;

    @Override
    public Wallet getWalletByUserId(Long userId) {
        QueryWrapper<Wallet> queryWrapper = new QueryWrapper<>();
        queryWrapper.eq("user_id", userId);
        return baseMapper.selectOne(queryWrapper);
    }

    @Transactional
    @Override
    public boolean recharge(Long userId, BigDecimal amount, String remark) {
        Wallet wallet = getWalletByUserId(userId);
        if (wallet == null) {
            wallet = new Wallet();
            wallet.setUserId(userId);
            wallet.setBalance(amount);
            wallet.setFrozenBalance(BigDecimal.ZERO);
            wallet.setCreateTime(new Date());
            wallet.setUpdateTime(new Date());
            baseMapper.insert(wallet);
        } else {
            BigDecimal newBalance = wallet.getBalance().add(amount);
            wallet.setBalance(newBalance);
            wallet.setUpdateTime(new Date());
            baseMapper.updateById(wallet);
        }

        // 记录交易
        WalletTransaction transaction = new WalletTransaction();
        transaction.setWalletId(wallet.getId());
        transaction.setUserId(userId);
        transaction.setTransactionType("RECHARGE");
        transaction.setAmount(amount);
        transaction.setBalanceBefore(wallet.getBalance().subtract(amount));
        transaction.setBalanceAfter(wallet.getBalance());
        transaction.setStatus("SUCCESS");
        transaction.setRemark(remark);
        transaction.setTransactionTime(new Date());
        transaction.setCreateTime(new Date());
        transaction.setUpdateTime(new Date());
        walletTransactionMapper.insert(transaction);

        return true;
    }

    @Transactional
    @Override
    public boolean pay(Long userId, BigDecimal amount, String orderNo, String remark) {
        Wallet wallet = getWalletByUserId(userId);
        if (wallet == null || wallet.getBalance().compareTo(amount) < 0) {
            return false;
        }

        BigDecimal newBalance = wallet.getBalance().subtract(amount);
        wallet.setBalance(newBalance);
        wallet.setUpdateTime(new Date());
        baseMapper.updateById(wallet);

        // 记录交易
        WalletTransaction transaction = new WalletTransaction();
        transaction.setWalletId(wallet.getId());
        transaction.setUserId(userId);
        transaction.setTransactionType("PAY");
        transaction.setAmount(amount.negate());
        transaction.setBalanceBefore(wallet.getBalance().add(amount));
        transaction.setBalanceAfter(wallet.getBalance());
        transaction.setStatus("SUCCESS");
        transaction.setOrderNo(orderNo);
        transaction.setRemark(remark);
        transaction.setTransactionTime(new Date());
        transaction.setCreateTime(new Date());
        transaction.setUpdateTime(new Date());
        walletTransactionMapper.insert(transaction);

        return true;
    }

    @Override
    public List<WalletTransaction> getTransactionsByUserId(Long userId, int page, int size) {
        QueryWrapper<WalletTransaction> queryWrapper = new QueryWrapper<>();
        queryWrapper.eq("user_id", userId);
        queryWrapper.orderByDesc("transaction_time");
        queryWrapper.last("LIMIT " + (page - 1) * size + ", " + size);
        return walletTransactionMapper.selectList(queryWrapper);
    }
}