package com.orderx.user.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.orderx.user.entity.Coupon;
import com.orderx.user.entity.CouponTemplate;

import java.util.List;

public interface CouponTemplateService extends IService<CouponTemplate> {
    List<CouponTemplate> getAvailableCouponTemplates();
    Coupon receiveCoupon(Long userId, Long couponTemplateId);
}
