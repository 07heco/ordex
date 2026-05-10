package com.orderx.user.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.orderx.user.entity.Coupon;

import java.util.List;

public interface CouponService extends IService<Coupon> {
    List<Coupon> getCouponsByUserId(Long userId);
}
