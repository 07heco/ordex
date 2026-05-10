package com.orderx.marketing.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.orderx.marketing.dto.CouponTemplateCreateDTO;
import com.orderx.marketing.dto.CouponTemplateUpdateDTO;
import com.orderx.marketing.entity.CouponTemplate;
import com.orderx.marketing.mapper.CouponTemplateMapper;
import com.orderx.marketing.service.CouponTemplateService;
import com.orderx.marketing.vo.CouponTemplateVO;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;
import java.time.LocalDateTime;
import java.time.ZoneId;

@Service
public class CouponTemplateServiceImpl extends ServiceImpl<CouponTemplateMapper, CouponTemplate> implements CouponTemplateService {
    @Override
    public CouponTemplateVO createCouponTemplate(CouponTemplateCreateDTO createDTO) {
        CouponTemplate template = new CouponTemplate();
        template.setName(createDTO.getName());
        template.setType(createDTO.getType());
        template.setValue(createDTO.getValue());
        template.setMinOrderAmount(createDTO.getMinOrderAmount());
        template.setTotalCount(createDTO.getTotalCount());
        template.setIssuedCount(0);
        template.setStartTime(createDTO.getStartTime());
        template.setEndTime(createDTO.getEndTime());
        template.setStatus("ACTIVE");
        save(template);
        return convertToVO(template);
    }

    @Override
    public CouponTemplateVO updateCouponTemplate(CouponTemplateUpdateDTO updateDTO) {
        CouponTemplate template = getById(updateDTO.getId());
        if (template != null) {
            if (updateDTO.getName() != null) {
                template.setName(updateDTO.getName());
            }
            if (updateDTO.getValue() != null) {
                template.setValue(updateDTO.getValue());
            }
            if (updateDTO.getMinOrderAmount() != null) {
                template.setMinOrderAmount(updateDTO.getMinOrderAmount());
            }
            if (updateDTO.getTotalCount() != null) {
                template.setTotalCount(updateDTO.getTotalCount());
            }
            if (updateDTO.getStartTime() != null) {
                template.setStartTime(updateDTO.getStartTime());
            }
            if (updateDTO.getEndTime() != null) {
                template.setEndTime(updateDTO.getEndTime());
            }
            if (updateDTO.getStatus() != null) {
                template.setStatus(updateDTO.getStatus());
            }
            updateById(template);
            return convertToVO(template);
        }
        return null;
    }

    @Override
    public CouponTemplateVO getCouponTemplateById(Long id) {
        CouponTemplate template = getById(id);
        return template != null ? convertToVO(template) : null;
    }

    @Override
    public List<CouponTemplateVO> getCouponTemplatesByStatus(String status) {
        List<CouponTemplate> templates = lambdaQuery().eq(CouponTemplate::getStatus, status).list();
        return templates.stream().map(this::convertToVO).collect(Collectors.toList());
    }

    @Override
    public boolean deleteCouponTemplate(Long id) {
        return removeById(id);
    }

    private CouponTemplateVO convertToVO(CouponTemplate template) {
        CouponTemplateVO vo = new CouponTemplateVO();
        vo.setId(template.getId());
        vo.setName(template.getName());
        vo.setType(template.getType());
        vo.setValue(template.getValue());
        vo.setMinOrderAmount(template.getMinOrderAmount());
        vo.setTotalCount(template.getTotalCount());
        vo.setIssuedCount(template.getIssuedCount());
        vo.setStartTime(template.getStartTime());
        vo.setEndTime(template.getEndTime());
        vo.setStatus(template.getStatus());
        vo.setCreateTime(template.getCreateTime() != null ? LocalDateTime.ofInstant(template.getCreateTime().toInstant(), ZoneId.systemDefault()) : null);
        vo.setUpdateTime(template.getUpdateTime() != null ? LocalDateTime.ofInstant(template.getUpdateTime().toInstant(), ZoneId.systemDefault()) : null);
        return vo;
    }
}