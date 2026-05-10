package com.orderx.marketing.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.orderx.marketing.dto.CouponCreateDTO;
import com.orderx.marketing.dto.CouponUpdateDTO;
import com.orderx.marketing.entity.Coupon;
import com.orderx.marketing.vo.CouponVO;

import java.util.List;

public interface CouponService extends IService<Coupon> {
    CouponVO createCoupon(CouponCreateDTO createDTO);
    CouponVO updateCoupon(CouponUpdateDTO updateDTO);
    CouponVO getCouponById(Long id);
    List<CouponVO> getCouponsByUserId(Long userId);
    List<CouponVO> getCouponsByStatus(String status);
    CouponVO receiveCoupon(Long userId, Long templateId);
    boolean deleteCoupon(Long id);
}