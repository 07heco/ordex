package com.orderx.user.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.orderx.user.entity.Coupon;
import com.orderx.user.entity.CouponTemplate;
import com.orderx.user.mapper.CouponMapper;
import com.orderx.user.mapper.CouponTemplateMapper;
import com.orderx.user.service.CouponTemplateService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Calendar;
import java.util.Date;
import java.util.List;
import java.util.UUID;

@Service
public class CouponTemplateServiceImpl extends ServiceImpl<CouponTemplateMapper, CouponTemplate> implements CouponTemplateService {

    @Autowired
    private CouponMapper couponMapper;

    @Override
    public List<CouponTemplate> getAvailableCouponTemplates() {
        Date now = new Date();
        QueryWrapper<CouponTemplate> queryWrapper = new QueryWrapper<>();
        queryWrapper.eq("status", 1);
        queryWrapper.le("receive_start_time", now);
        queryWrapper.ge("receive_end_time", now);
        queryWrapper.orderByAsc("id");
        return list(queryWrapper);
    }

    @Override
    @Transactional
    public Coupon receiveCoupon(Long userId, Long couponTemplateId) {
        Date now = new Date();
        
        CouponTemplate template = getById(couponTemplateId);
        if (template == null) {
            throw new RuntimeException("优惠券模板不存在");
        }
        
        if (template.getStatus() != 1) {
            throw new RuntimeException("该优惠券已禁用");
        }
        
        if (now.before(template.getReceiveStartTime()) || now.after(template.getReceiveEndTime())) {
            throw new RuntimeException("不在领取时间范围内");
        }
        
        if (template.getUsedCount() >= template.getTotalCount()) {
            throw new RuntimeException("优惠券已领完");
        }
        
        QueryWrapper<Coupon> checkWrapper = new QueryWrapper<>();
        checkWrapper.eq("user_id", userId);
        checkWrapper.eq("coupon_template_id", couponTemplateId);
        Coupon existingCoupon = couponMapper.selectOne(checkWrapper);
        if (existingCoupon != null) {
            throw new RuntimeException("您已领取过该优惠券");
        }
        
        template.setUsedCount(template.getUsedCount() + 1);
        updateById(template);
        
        Coupon coupon = new Coupon();
        coupon.setUserId(userId);
        coupon.setCouponTemplateId(couponTemplateId);
        coupon.setCouponCode("COUPON" + UUID.randomUUID().toString().replace("-", "").substring(0, 16));
        coupon.setStatus("UNUSED");
        
        Calendar calendar = Calendar.getInstance();
        calendar.setTime(now);
        calendar.add(Calendar.DAY_OF_MONTH, template.getValidDays());
        coupon.setExpireTime(calendar.getTime());
        
        coupon.setCreateTime(now);
        coupon.setUpdateTime(now);
        
        couponMapper.insert(coupon);
        
        return coupon;
    }
}
