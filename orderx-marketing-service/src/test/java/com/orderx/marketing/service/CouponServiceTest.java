package com.orderx.marketing.service;

import com.orderx.marketing.dto.CouponCreateDTO;
import com.orderx.marketing.dto.CouponUpdateDTO;
import com.orderx.marketing.vo.CouponVO;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class CouponServiceTest {
    @Autowired
    private CouponService couponService;

    @Test
    void testCreateCoupon() {
        CouponCreateDTO createDTO = new CouponCreateDTO();
        createDTO.setCouponCode("TEST-COUPON-001");
        createDTO.setName("测试优惠券");
        createDTO.setType("满减");
        createDTO.setValue(100);
        createDTO.setMinOrderAmount(1000);
        createDTO.setTemplateId(1L);

        CouponVO couponVO = couponService.createCoupon(createDTO);
        assertNotNull(couponVO);
        assertEquals("TEST-COUPON-001", couponVO.getCouponCode());
        assertEquals("测试优惠券", couponVO.getName());
    }

    @Test
    void testUpdateCoupon() {
        // 先创建一个优惠券
        CouponCreateDTO createDTO = new CouponCreateDTO();
        createDTO.setCouponCode("TEST-COUPON-002");
        createDTO.setName("测试优惠券2");
        createDTO.setType("满减");
        createDTO.setValue(100);
        createDTO.setMinOrderAmount(1000);
        createDTO.setTemplateId(1L);
        CouponVO createdCoupon = couponService.createCoupon(createDTO);

        // 更新优惠券
        CouponUpdateDTO updateDTO = new CouponUpdateDTO();
        updateDTO.setId(createdCoupon.getId());
        updateDTO.setStatus("USED");
        updateDTO.setName("更新后的优惠券");

        CouponVO updatedCoupon = couponService.updateCoupon(updateDTO);
        assertNotNull(updatedCoupon);
        assertEquals("USED", updatedCoupon.getStatus());
        assertEquals("更新后的优惠券", updatedCoupon.getName());
    }

    @Test
    void testGetCouponById() {
        // 先创建一个优惠券
        CouponCreateDTO createDTO = new CouponCreateDTO();
        createDTO.setCouponCode("TEST-COUPON-003");
        createDTO.setName("测试优惠券3");
        createDTO.setType("满减");
        createDTO.setValue(100);
        createDTO.setMinOrderAmount(1000);
        createDTO.setTemplateId(1L);
        CouponVO createdCoupon = couponService.createCoupon(createDTO);

        // 根据ID获取优惠券
        CouponVO couponVO = couponService.getCouponById(createdCoupon.getId());
        assertNotNull(couponVO);
        assertEquals(createdCoupon.getId(), couponVO.getId());
    }

    @Test
    void testGetCouponsByStatus() {
        // 先创建一个优惠券
        CouponCreateDTO createDTO = new CouponCreateDTO();
        createDTO.setCouponCode("TEST-COUPON-004");
        createDTO.setName("测试优惠券4");
        createDTO.setType("满减");
        createDTO.setValue(100);
        createDTO.setMinOrderAmount(1000);
        createDTO.setTemplateId(1L);
        couponService.createCoupon(createDTO);

        // 根据状态获取优惠券
        assertNotNull(couponService.getCouponsByStatus("ACTIVE"));
    }

    @Test
    void testDeleteCoupon() {
        // 先创建一个优惠券
        CouponCreateDTO createDTO = new CouponCreateDTO();
        createDTO.setCouponCode("TEST-COUPON-005");
        createDTO.setName("测试优惠券5");
        createDTO.setType("满减");
        createDTO.setValue(100);
        createDTO.setMinOrderAmount(1000);
        createDTO.setTemplateId(1L);
        CouponVO createdCoupon = couponService.createCoupon(createDTO);

        // 删除优惠券
        boolean result = couponService.deleteCoupon(createdCoupon.getId());
        assertTrue(result);

        // 验证删除成功
        assertNull(couponService.getCouponById(createdCoupon.getId()));
    }
}