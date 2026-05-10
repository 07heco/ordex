package com.orderx.pay.service;

import com.orderx.pay.dto.PayCreateDTO;
import com.orderx.pay.dto.PayUpdateDTO;
import com.orderx.pay.vo.PayVO;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.math.BigDecimal;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class PayServiceTest {

    @Autowired
    private PayService payService;

    @Test
    void createPay() {
        PayCreateDTO payCreateDTO = new PayCreateDTO();
        payCreateDTO.setOrderId(1L);
        payCreateDTO.setUserId(1L);
        payCreateDTO.setAmount(new BigDecimal(100.00));
        payCreateDTO.setPayMethod("ALIPAY");

        PayVO payVO = payService.createPay(payCreateDTO);
        assertNotNull(payVO);
        assertEquals(1L, payVO.getOrderId());
        assertEquals(1L, payVO.getUserId());
        assertEquals(new BigDecimal(100.00), payVO.getAmount());
        assertEquals("ALIPAY", payVO.getPayMethod());
        assertEquals("PENDING", payVO.getPayStatus());
    }

    @Test
    void updatePay() {
        // 先创建一个支付记录
        PayCreateDTO payCreateDTO = new PayCreateDTO();
        payCreateDTO.setOrderId(2L);
        payCreateDTO.setUserId(1L);
        payCreateDTO.setAmount(new BigDecimal(200.00));
        payCreateDTO.setPayMethod("WECHAT");
        PayVO createdPay = payService.createPay(payCreateDTO);

        // 更新支付状态
        PayUpdateDTO payUpdateDTO = new PayUpdateDTO();
        payUpdateDTO.setId(createdPay.getId());
        payUpdateDTO.setPayStatus("SUCCESS");
        payUpdateDTO.setTransactionId("TRX123456");

        PayVO updatedPay = payService.updatePay(payUpdateDTO);
        assertNotNull(updatedPay);
        assertEquals("SUCCESS", updatedPay.getPayStatus());
        assertEquals("TRX123456", updatedPay.getTransactionId());
    }

    @Test
    void getPayById() {
        // 先创建一个支付记录
        PayCreateDTO payCreateDTO = new PayCreateDTO();
        payCreateDTO.setOrderId(3L);
        payCreateDTO.setUserId(1L);
        payCreateDTO.setAmount(new BigDecimal(300.00));
        payCreateDTO.setPayMethod("ALIPAY");
        PayVO createdPay = payService.createPay(payCreateDTO);

        // 根据ID获取支付记录
        PayVO payVO = payService.getPayById(createdPay.getId());
        assertNotNull(payVO);
        assertEquals(createdPay.getId(), payVO.getId());
    }

    @Test
    void getPayByOrderId() {
        // 先创建一个支付记录
        PayCreateDTO payCreateDTO = new PayCreateDTO();
        payCreateDTO.setOrderId(4L);
        payCreateDTO.setUserId(1L);
        payCreateDTO.setAmount(new BigDecimal(400.00));
        payCreateDTO.setPayMethod("WECHAT");
        payService.createPay(payCreateDTO);

        // 根据订单ID获取支付记录
        PayVO payVO = payService.getPayByOrderId(4L);
        assertNotNull(payVO);
        assertEquals(4L, payVO.getOrderId());
    }

    @Test
    void getPaysByUserId() {
        // 先创建两个支付记录
        PayCreateDTO payCreateDTO1 = new PayCreateDTO();
        payCreateDTO1.setOrderId(5L);
        payCreateDTO1.setUserId(2L);
        payCreateDTO1.setAmount(new BigDecimal(500.00));
        payCreateDTO1.setPayMethod("ALIPAY");
        payService.createPay(payCreateDTO1);

        PayCreateDTO payCreateDTO2 = new PayCreateDTO();
        payCreateDTO2.setOrderId(6L);
        payCreateDTO2.setUserId(2L);
        payCreateDTO2.setAmount(new BigDecimal(600.00));
        payCreateDTO2.setPayMethod("WECHAT");
        payService.createPay(payCreateDTO2);

        // 根据用户ID获取支付记录列表
        List<PayVO> payVOs = payService.getPaysByUserId(2L);
        assertNotNull(payVOs);
        assertTrue(payVOs.size() >= 2);
    }
}
