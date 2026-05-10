package com.orderx.pay.service;

import com.orderx.pay.dto.PayCreateDTO;
import com.orderx.pay.dto.PayUpdateDTO;
import com.orderx.pay.vo.PayVO;

import java.util.List;

public interface PayService {
    PayVO createPay(PayCreateDTO payCreateDTO);
    PayVO updatePay(PayUpdateDTO payUpdateDTO);
    PayVO getPayById(Long id);
    PayVO getPayByOrderId(Long orderId);
    List<PayVO> getPaysByUserId(Long userId);
}
