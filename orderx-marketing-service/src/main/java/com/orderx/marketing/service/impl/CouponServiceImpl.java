package com.orderx.marketing.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.orderx.marketing.dto.CouponCreateDTO;
import com.orderx.marketing.dto.CouponUpdateDTO;
import com.orderx.marketing.entity.Coupon;
import com.orderx.marketing.entity.CouponTemplate;
import com.orderx.marketing.mapper.CouponMapper;
import com.orderx.marketing.service.CouponService;
import com.orderx.marketing.service.CouponTemplateService;
import com.orderx.marketing.vo.CouponVO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;
import java.time.LocalDateTime;
import java.time.ZoneId;

@Service
public class CouponServiceImpl extends ServiceImpl<CouponMapper, Coupon> implements CouponService {

    @Autowired
    private CouponTemplateService couponTemplateService;

    @Override
    public CouponVO createCoupon(CouponCreateDTO createDTO) {
        Coupon coupon = new Coupon();
        coupon.setCouponCode(createDTO.getCouponCode());
        coupon.setName(createDTO.getName());
        coupon.setType(createDTO.getType());
        coupon.setValue(createDTO.getValue());
        coupon.setMinOrderAmount(createDTO.getMinOrderAmount());
        coupon.setStatus("ACTIVE");
        coupon.setTemplateId(createDTO.getTemplateId());
        save(coupon);
        return convertToVO(coupon);
    }

    @Override
    public CouponVO updateCoupon(CouponUpdateDTO updateDTO) {
        Coupon coupon = getById(updateDTO.getId());
        if (coupon != null) {
            if (updateDTO.getStatus() != null) {
                coupon.setStatus(updateDTO.getStatus());
            }
            if (updateDTO.getName() != null) {
                coupon.setName(updateDTO.getName());
            }
            if (updateDTO.getMinOrderAmount() != null) {
                coupon.setMinOrderAmount(updateDTO.getMinOrderAmount());
            }
            updateById(coupon);
            return convertToVO(coupon);
        }
        return null;
    }

    @Override
    public CouponVO getCouponById(Long id) {
        Coupon coupon = getById(id);
        return coupon != null ? convertToVO(coupon) : null;
    }

    @Override
    public List<CouponVO> getCouponsByUserId(Long userId) {
        List<Coupon> coupons = lambdaQuery().eq(Coupon::getUserId, userId).list();
        return coupons.stream().map(this::convertToVO).collect(Collectors.toList());
    }

    @Override
    public List<CouponVO> getCouponsByStatus(String status) {
        List<Coupon> coupons = lambdaQuery().eq(Coupon::getStatus, status).list();
        return coupons.stream().map(this::convertToVO).collect(Collectors.toList());
    }

    @Override
    @Transactional
    public CouponVO receiveCoupon(Long userId, Long templateId) {
        CouponTemplate template = couponTemplateService.getById(templateId);
        if (template == null) {
            throw new RuntimeException("优惠券模板不存在");
        }
        if (!"ACTIVE".equals(template.getStatus())) {
            throw new RuntimeException("优惠券模板已失效");
        }
        if (template.getIssuedCount() >= template.getTotalCount()) {
            throw new RuntimeException("优惠券已领完");
        }

        Coupon coupon = new Coupon();
        coupon.setUserId(userId);
        coupon.setCouponCode("COUPON_" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        coupon.setName(template.getName());
        coupon.setType(template.getType());
        coupon.setValue(template.getValue());
        coupon.setMinOrderAmount(template.getMinOrderAmount());
        coupon.setStatus("UNUSED");
        coupon.setTemplateId(templateId);
        save(coupon);

        template.setIssuedCount(template.getIssuedCount() + 1);
        couponTemplateService.updateById(template);

        return convertToVO(coupon);
    }

    @Override
    public boolean deleteCoupon(Long id) {
        return removeById(id);
    }

    private CouponVO convertToVO(Coupon coupon) {
        CouponVO vo = new CouponVO();
        vo.setId(coupon.getId());
        vo.setUserId(coupon.getUserId());
        vo.setCouponCode(coupon.getCouponCode());
        vo.setName(coupon.getName());
        vo.setType(coupon.getType());
        vo.setValue(coupon.getValue());
        vo.setMinOrderAmount(coupon.getMinOrderAmount());
        vo.setStatus(coupon.getStatus());
        vo.setTemplateId(coupon.getTemplateId());
        vo.setCreateTime(coupon.getCreateTime() != null ? LocalDateTime.ofInstant(coupon.getCreateTime().toInstant(), ZoneId.systemDefault()) : null);
        vo.setUpdateTime(coupon.getUpdateTime() != null ? LocalDateTime.ofInstant(coupon.getUpdateTime().toInstant(), ZoneId.systemDefault()) : null);
        return vo;
    }
}