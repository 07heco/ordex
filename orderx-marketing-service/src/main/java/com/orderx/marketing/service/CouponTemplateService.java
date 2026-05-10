package com.orderx.marketing.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.orderx.marketing.dto.CouponTemplateCreateDTO;
import com.orderx.marketing.dto.CouponTemplateUpdateDTO;
import com.orderx.marketing.entity.CouponTemplate;
import com.orderx.marketing.vo.CouponTemplateVO;

import java.util.List;

public interface CouponTemplateService extends IService<CouponTemplate> {
    CouponTemplateVO createCouponTemplate(CouponTemplateCreateDTO createDTO);
    CouponTemplateVO updateCouponTemplate(CouponTemplateUpdateDTO updateDTO);
    CouponTemplateVO getCouponTemplateById(Long id);
    List<CouponTemplateVO> getCouponTemplatesByStatus(String status);
    boolean deleteCouponTemplate(Long id);
}