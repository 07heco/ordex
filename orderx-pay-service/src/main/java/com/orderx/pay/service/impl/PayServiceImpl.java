package com.orderx.pay.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.orderx.pay.dto.PayCreateDTO;
import com.orderx.pay.dto.PayUpdateDTO;
import com.orderx.pay.entity.Pay;
import com.orderx.pay.mapper.PayMapper;
import com.orderx.pay.service.PayService;
import com.orderx.pay.vo.PayVO;
import com.orderx.common.utils.DateUtil;
import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import jakarta.annotation.Resource;
import java.util.ArrayList;
import java.util.List;

@Service
public class PayServiceImpl implements PayService {

    @Resource
    private PayMapper payMapper;

    @Override
    public PayVO createPay(PayCreateDTO payCreateDTO) {
        Pay pay = new Pay();
        BeanUtils.copyProperties(payCreateDTO, pay);
        pay.setPayStatus("PENDING");
        payMapper.insert(pay);
        return convertToVO(pay);
    }

    @Override
    public PayVO updatePay(PayUpdateDTO payUpdateDTO) {
        Pay pay = payMapper.selectById(payUpdateDTO.getId());
        if (pay != null) {
            pay.setPayStatus(payUpdateDTO.getPayStatus());
            pay.setTransactionId(payUpdateDTO.getTransactionId());
            payMapper.updateById(pay);
            return convertToVO(pay);
        }
        return null;
    }

    @Override
    public PayVO getPayById(Long id) {
        Pay pay = payMapper.selectById(id);
        return pay != null ? convertToVO(pay) : null;
    }

    @Override
    public PayVO getPayByOrderId(Long orderId) {
        LambdaQueryWrapper<Pay> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Pay::getOrderId, orderId);
        Pay pay = payMapper.selectOne(wrapper);
        return pay != null ? convertToVO(pay) : null;
    }

    @Override
    public List<PayVO> getPaysByUserId(Long userId) {
        LambdaQueryWrapper<Pay> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(Pay::getUserId, userId);
        List<Pay> pays = payMapper.selectList(wrapper);
        List<PayVO> payVOs = new ArrayList<>();
        for (Pay pay : pays) {
            payVOs.add(convertToVO(pay));
        }
        return payVOs;
    }

    private PayVO convertToVO(Pay pay) {
        PayVO payVO = new PayVO();
        BeanUtils.copyProperties(pay, payVO);
        payVO.setCreateTime(pay.getCreateTime() != null ? DateUtil.formatDateTime(pay.getCreateTime()) : null);
        payVO.setUpdateTime(pay.getUpdateTime() != null ? DateUtil.formatDateTime(pay.getUpdateTime()) : null);
        return payVO;
    }
}
