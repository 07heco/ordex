package com.orderx.marketing.service;

import com.orderx.marketing.dto.CouponTemplateCreateDTO;
import com.orderx.marketing.dto.CouponTemplateUpdateDTO;
import com.orderx.marketing.entity.CouponTemplate;
import com.orderx.marketing.service.impl.CouponTemplateServiceImpl;
import com.orderx.marketing.vo.CouponTemplateVO;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class CouponTemplateServiceTest {

    @Mock
    private com.orderx.marketing.mapper.CouponTemplateMapper couponTemplateMapper;

    @InjectMocks
    private CouponTemplateServiceImpl couponTemplateService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void testCreateCouponTemplate() {
        CouponTemplateCreateDTO createDTO = new CouponTemplateCreateDTO();
        createDTO.setName("测试优惠券模板");
        createDTO.setType("满减");
        createDTO.setValue(100);
        createDTO.setMinOrderAmount(1000);
        createDTO.setTotalCount(1000);
        createDTO.setStartTime(LocalDateTime.now());
        createDTO.setEndTime(LocalDateTime.now().plusDays(30));

        CouponTemplate template = new CouponTemplate();
        template.setId(1L);
        template.setName("测试优惠券模板");
        template.setType("满减");
        template.setValue(100);
        template.setMinOrderAmount(1000);
        template.setTotalCount(1000);
        template.setIssuedCount(0);
        template.setStartTime(createDTO.getStartTime());
        template.setEndTime(createDTO.getEndTime());
        template.setStatus("ACTIVE");

        when(couponTemplateMapper.insert(any(CouponTemplate.class))).thenReturn(1);

        CouponTemplateVO templateVO = couponTemplateService.createCouponTemplate(createDTO);
        assertNotNull(templateVO);
        assertEquals("测试优惠券模板", templateVO.getName());
        assertEquals(1000, templateVO.getTotalCount());
        verify(couponTemplateMapper, times(1)).insert(any(CouponTemplate.class));
    }

    @Test
    void testUpdateCouponTemplate() {
        // 模拟获取优惠券模板
        CouponTemplate template = new CouponTemplate();
        template.setId(1L);
        template.setName("测试优惠券模板2");
        template.setStatus("ACTIVE");

        when(couponTemplateMapper.selectById(1L)).thenReturn(template);
        when(couponTemplateMapper.updateById(any(CouponTemplate.class))).thenReturn(1);

        // 更新优惠券模板
        CouponTemplateUpdateDTO updateDTO = new CouponTemplateUpdateDTO();
        updateDTO.setId(1L);
        updateDTO.setName("更新后的优惠券模板");
        updateDTO.setStatus("INACTIVE");

        CouponTemplateVO updatedTemplate = couponTemplateService.updateCouponTemplate(updateDTO);
        assertNotNull(updatedTemplate);
        assertEquals("更新后的优惠券模板", updatedTemplate.getName());
        assertEquals("INACTIVE", updatedTemplate.getStatus());
        verify(couponTemplateMapper, times(1)).updateById(any(CouponTemplate.class));
    }

    @Test
    void testGetCouponTemplateById() {
        // 模拟获取优惠券模板
        CouponTemplate template = new CouponTemplate();
        template.setId(1L);
        template.setName("测试优惠券模板3");

        when(couponTemplateMapper.selectById(1L)).thenReturn(template);

        // 根据ID获取优惠券模板
        CouponTemplateVO templateVO = couponTemplateService.getCouponTemplateById(1L);
        assertNotNull(templateVO);
        assertEquals(1L, templateVO.getId());
        verify(couponTemplateMapper, times(1)).selectById(1L);
    }

    @Test
    void testGetCouponTemplatesByStatus() {
        // 模拟获取优惠券模板列表
        List<CouponTemplate> templates = new ArrayList<>();
        CouponTemplate template = new CouponTemplate();
        template.setId(1L);
        template.setName("测试优惠券模板4");
        template.setStatus("ACTIVE");
        templates.add(template);

        when(couponTemplateMapper.selectList(any())).thenReturn(templates);

        // 根据状态获取优惠券模板
        List<CouponTemplateVO> result = couponTemplateService.getCouponTemplatesByStatus("ACTIVE");
        assertNotNull(result);
        assertFalse(result.isEmpty());
        verify(couponTemplateMapper, times(1)).selectList(any());
    }

    @Test
    void testDeleteCouponTemplate() {
        when(couponTemplateMapper.deleteById(1L)).thenReturn(1);

        // 删除优惠券模板
        boolean result = couponTemplateService.deleteCouponTemplate(1L);
        assertTrue(result);
        verify(couponTemplateMapper, times(1)).deleteById(1L);
    }
}