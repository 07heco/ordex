package com.orderx.wallet.service.impl;

import com.orderx.wallet.dto.WalletPayDTO;
import com.orderx.wallet.dto.WalletRechargeDTO;
import com.orderx.wallet.entity.Wallet;
import com.orderx.wallet.entity.WalletTransaction;
import com.orderx.wallet.mapper.WalletMapper;
import com.orderx.wallet.mapper.WalletTransactionMapper;
import com.orderx.wallet.service.WalletService;
import com.orderx.wallet.vo.WalletVO;
import com.orderx.wallet.vo.WalletTransactionVO;
import com.orderx.common.exception.BusinessException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class WalletServiceImpl implements WalletService {

    private final WalletMapper walletMapper;
    private final WalletTransactionMapper transactionMapper;

    @Override
    public WalletVO getWalletByUserId(Long userId) {
        Wallet wallet = walletMapper.selectByUserId(userId);
        if (wallet == null) {
            wallet = createWallet(userId);
        }
        return convertToVO(wallet);
    }

    @Override
    @Transactional
    public WalletVO recharge(WalletRechargeDTO rechargeDTO) {
        Wallet wallet = walletMapper.selectByUserId(rechargeDTO.getUserId());
        if (wallet == null) {
            wallet = createWallet(rechargeDTO.getUserId());
        }

        BigDecimal balanceBefore = wallet.getBalance();
        BigDecimal balanceAfter = balanceBefore.add(rechargeDTO.getAmount());

        // 更新余额
        walletMapper.updateBalance(wallet.getId(), rechargeDTO.getAmount());

        // 记录交易
        recordTransaction(wallet, "RECHARGE", rechargeDTO.getAmount(), balanceBefore, balanceAfter, null, rechargeDTO.getRemark());

        wallet.setBalance(balanceAfter);
        return convertToVO(wallet);
    }

    @Override
    @Transactional
    public boolean pay(WalletPayDTO payDTO) {
        Wallet wallet = walletMapper.selectByUserId(payDTO.getUserId());
        if (wallet == null) {
            throw new BusinessException("钱包不存在");
        }

        if (wallet.getBalance().compareTo(payDTO.getAmount()) < 0) {
            throw new BusinessException("余额不足");
        }

        BigDecimal balanceBefore = wallet.getBalance();
        BigDecimal balanceAfter = balanceBefore.subtract(payDTO.getAmount());

        // 更新余额
        walletMapper.updateBalance(wallet.getId(), payDTO.getAmount().negate());

        // 记录交易
        recordTransaction(wallet, "PAY", payDTO.getAmount().negate(), balanceBefore, balanceAfter, payDTO.getOrderNo(), payDTO.getRemark());

        return true;
    }

    @Override
    public List<WalletTransactionVO> getTransactionsByUserId(Long userId) {
        List<WalletTransaction> transactions = transactionMapper.selectByUserId(userId);
        return transactions.stream().map(this::convertToTransactionVO).collect(Collectors.toList());
    }

    @Override
    public List<WalletTransactionVO> getTransactionsByWalletId(Long walletId) {
        List<WalletTransaction> transactions = transactionMapper.selectByWalletId(walletId);
        return transactions.stream().map(this::convertToTransactionVO).collect(Collectors.toList());
    }

    @Override
    public BigDecimal getAvailableBalance(Long userId) {
        Wallet wallet = walletMapper.selectByUserId(userId);
        if (wallet == null) {
            return BigDecimal.ZERO;
        }
        return wallet.getBalance();
    }

    private Wallet createWallet(Long userId) {
        Wallet wallet = new Wallet();
        wallet.setUserId(userId);
        wallet.setBalance(BigDecimal.ZERO);
        wallet.setFrozenBalance(BigDecimal.ZERO);
        wallet.setCreateTime(LocalDateTime.now());
        wallet.setUpdateTime(LocalDateTime.now());
        walletMapper.insert(wallet);
        return wallet;
    }

    private void recordTransaction(Wallet wallet, String transactionType, BigDecimal amount, 
                                 BigDecimal balanceBefore, BigDecimal balanceAfter, 
                                 String orderNo, String remark) {
        WalletTransaction transaction = new WalletTransaction();
        transaction.setUserId(wallet.getUserId());
        transaction.setWalletId(wallet.getId());
        transaction.setTransactionType(transactionType);
        transaction.setAmount(amount);
        transaction.setBalanceBefore(balanceBefore);
        transaction.setBalanceAfter(balanceAfter);
        transaction.setOrderNo(orderNo);
        transaction.setStatus("SUCCESS");
        transaction.setRemark(remark);
        transaction.setCreateTime(LocalDateTime.now());
        transactionMapper.insert(transaction);
    }

    private WalletVO convertToVO(Wallet wallet) {
        WalletVO vo = new WalletVO();
        vo.setId(wallet.getId());
        vo.setUserId(wallet.getUserId());
        vo.setBalance(wallet.getBalance());
        vo.setFrozenBalance(wallet.getFrozenBalance());
        vo.setCreateTime(wallet.getCreateTime());
        vo.setUpdateTime(wallet.getUpdateTime());
        return vo;
    }

    private WalletTransactionVO convertToTransactionVO(WalletTransaction transaction) {
        WalletTransactionVO vo = new WalletTransactionVO();
        vo.setId(transaction.getId());
        vo.setUserId(transaction.getUserId());
        vo.setWalletId(transaction.getWalletId());
        vo.setTransactionType(transaction.getTransactionType());
        vo.setAmount(transaction.getAmount());
        vo.setBalanceBefore(transaction.getBalanceBefore());
        vo.setBalanceAfter(transaction.getBalanceAfter());
        vo.setOrderNo(transaction.getOrderNo());
        vo.setStatus(transaction.getStatus());
        vo.setRemark(transaction.getRemark());
        vo.setCreateTime(transaction.getCreateTime());
        return vo;
    }
}