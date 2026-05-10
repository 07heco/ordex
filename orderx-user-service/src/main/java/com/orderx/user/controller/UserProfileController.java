package com.orderx.user.controller;

import com.orderx.common.response.ResponseResult;
import com.orderx.user.entity.BrowseHistory;
import com.orderx.user.entity.Coupon;
import com.orderx.user.entity.CouponTemplate;
import com.orderx.user.entity.Favorite;
import com.orderx.user.entity.Wallet;
import com.orderx.user.entity.WalletTransaction;
import com.orderx.user.service.BrowseHistoryService;
import com.orderx.user.service.CouponService;
import com.orderx.user.service.CouponTemplateService;
import com.orderx.user.service.FavoriteService;
import com.orderx.user.service.WalletService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/user/profile")
public class UserProfileController {

    @Autowired
    private WalletService walletService;

    @Autowired
    private FavoriteService favoriteService;

    @Autowired
    private BrowseHistoryService browseHistoryService;

    @Autowired
    private CouponTemplateService couponTemplateService;

    @Autowired
    private CouponService couponService;

    // 钱包相关接口
    @GetMapping("/wallet")
    public ResponseResult<Wallet> getWallet(@RequestParam Long userId) {
        Wallet wallet = walletService.getWalletByUserId(userId);
        return ResponseResult.success(wallet);
    }

    @PostMapping("/wallet/recharge")
    public ResponseResult<Boolean> recharge(@RequestParam Long userId, @RequestParam BigDecimal amount, @RequestParam String remark) {
        boolean result = walletService.recharge(userId, amount, remark);
        return ResponseResult.success(result);
    }

    @GetMapping("/wallet/transactions")
    public ResponseResult<List<WalletTransaction>> getTransactions(@RequestParam Long userId, @RequestParam int page, @RequestParam int size) {
        List<WalletTransaction> transactions = walletService.getTransactionsByUserId(userId, page, size);
        return ResponseResult.success(transactions);
    }

    @PostMapping("/wallet/pay")
    public ResponseResult<Boolean> pay(@RequestParam Long userId, @RequestParam BigDecimal amount, @RequestParam String orderNo, @RequestParam String remark) {
        boolean result = walletService.pay(userId, amount, orderNo, remark);
        return ResponseResult.success(result);
    }

    // 收藏相关接口
    @PostMapping("/favorite/add")
    public ResponseResult<Boolean> addFavorite(@RequestParam Long userId, @RequestParam Long productId) {
        boolean result = favoriteService.addFavorite(userId, productId);
        return ResponseResult.success(result);
    }

    @PostMapping("/favorite/remove")
    public ResponseResult<Boolean> removeFavorite(@RequestParam Long userId, @RequestParam Long productId) {
        boolean result = favoriteService.removeFavorite(userId, productId);
        return ResponseResult.success(result);
    }

    @GetMapping("/favorite/list")
    public ResponseResult<List<Favorite>> getFavorites(@RequestParam Long userId, @RequestParam int page, @RequestParam int size) {
        List<Favorite> favorites = favoriteService.getFavoritesByUserId(userId, page, size);
        return ResponseResult.success(favorites);
    }

    @GetMapping("/favorite/check")
    public ResponseResult<Boolean> checkFavorite(@RequestParam Long userId, @RequestParam Long productId) {
        boolean result = favoriteService.isFavorite(userId, productId);
        return ResponseResult.success(result);
    }

    // 浏览历史相关接口
    @PostMapping("/history/add")
    public ResponseResult<Void> addBrowseHistory(@RequestParam Long userId, @RequestParam Long productId) {
        browseHistoryService.addBrowseHistory(userId, productId);
        return ResponseResult.success();
    }

    @GetMapping("/history/list")
    public ResponseResult<List<BrowseHistory>> getBrowseHistory(@RequestParam Long userId, @RequestParam int page, @RequestParam int size) {
        List<BrowseHistory> history = browseHistoryService.getBrowseHistoryByUserId(userId, page, size);
        return ResponseResult.success(history);
    }

    @PostMapping("/history/clear")
    public ResponseResult<Void> clearBrowseHistory(@RequestParam Long userId) {
        browseHistoryService.clearBrowseHistory(userId);
        return ResponseResult.success();
    }

    // 优惠券相关接口
    @GetMapping("/coupon/templates")
    public ResponseResult<List<CouponTemplate>> getAvailableCouponTemplates() {
        List<CouponTemplate> templates = couponTemplateService.getAvailableCouponTemplates();
        return ResponseResult.success(templates);
    }

    @PostMapping("/coupon/receive")
    public ResponseResult<Coupon> receiveCoupon(@RequestParam Long userId, @RequestParam Long couponTemplateId) {
        Coupon coupon = couponTemplateService.receiveCoupon(userId, couponTemplateId);
        return ResponseResult.success(coupon);
    }

    @GetMapping("/coupon/list")
    public ResponseResult<List<Coupon>> getCouponsByUserId(@RequestParam Long userId) {
        List<Coupon> coupons = couponService.getCouponsByUserId(userId);
        return ResponseResult.success(coupons);
    }
}