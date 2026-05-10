package com.orderx.wallet.controller;

import com.orderx.common.response.ResponseResult;
import com.orderx.wallet.dto.WalletPayDTO;
import com.orderx.wallet.dto.WalletRechargeDTO;
import com.orderx.wallet.service.WalletService;
import com.orderx.wallet.vo.WalletVO;
import com.orderx.wallet.vo.WalletTransactionVO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@Tag(name = "钱包管理", description = "钱包余额查询、充值、支付、交易记录")
@RestController
@RequestMapping("/api/wallet")
@RequiredArgsConstructor
public class WalletController {

    private final WalletService walletService;

    @Operation(summary = "获取用户钱包信息", description = "根据用户ID获取钱包余额及冻结金额")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "查询成功"),
        @ApiResponse(responseCode = "500", description = "钱包不存在")
    })
    @GetMapping("/user/{userId}")
    public ResponseResult<WalletVO> getWalletByUserId(
            @Parameter(description = "用户ID", required = true) @PathVariable Long userId) {
        return ResponseResult.success(walletService.getWalletByUserId(userId));
    }

    @Operation(summary = "钱包充值", description = "用户向钱包充值指定金额")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "充值成功"),
        @ApiResponse(responseCode = "500", description = "充值失败")
    })
    @PostMapping("/recharge")
    public ResponseResult<WalletVO> recharge(
            @Parameter(description = "充值信息(用户ID+金额)", required = true) @RequestBody WalletRechargeDTO rechargeDTO) {
        return ResponseResult.success(walletService.recharge(rechargeDTO));
    }

    @Operation(summary = "钱包支付", description = "使用钱包余额进行支付")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "支付成功"),
        @ApiResponse(responseCode = "500", description = "余额不足或支付失败")
    })
    @PostMapping("/pay")
    public ResponseResult<Boolean> pay(
            @Parameter(description = "支付信息(用户ID+金额+订单ID)", required = true) @RequestBody WalletPayDTO payDTO) {
        return ResponseResult.success(walletService.pay(payDTO));
    }

    @Operation(summary = "获取用户交易记录", description = "根据用户ID获取所有交易记录")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "查询成功")
    })
    @GetMapping("/transactions/user/{userId}")
    public ResponseResult<List<WalletTransactionVO>> getTransactionsByUserId(
            @Parameter(description = "用户ID", required = true) @PathVariable Long userId) {
        return ResponseResult.success(walletService.getTransactionsByUserId(userId));
    }

    @Operation(summary = "获取钱包交易记录", description = "根据钱包ID获取交易记录")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "查询成功")
    })
    @GetMapping("/transactions/wallet/{walletId}")
    public ResponseResult<List<WalletTransactionVO>> getTransactionsByWalletId(
            @Parameter(description = "钱包ID", required = true) @PathVariable Long walletId) {
        return ResponseResult.success(walletService.getTransactionsByWalletId(walletId));
    }

    @Operation(summary = "获取可用余额", description = "获取用户钱包可用余额(余额-冻结金额)")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "查询成功")
    })
    @GetMapping("/balance/{userId}")
    public ResponseResult<BigDecimal> getAvailableBalance(
            @Parameter(description = "用户ID", required = true) @PathVariable Long userId) {
        return ResponseResult.success(walletService.getAvailableBalance(userId));
    }
}