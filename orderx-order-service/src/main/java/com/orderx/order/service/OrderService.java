package com.orderx.order.service;

import com.orderx.order.dto.OrderCreateDTO;
import com.orderx.order.dto.OrderUpdateDTO;
import com.orderx.order.vo.OrderVO;
import com.baomidou.mybatisplus.extension.service.IService;
import com.orderx.order.entity.Order;

import java.util.List;

public interface OrderService extends IService<Order> {

    /**
     * 创建订单
     */
    OrderVO createOrder(OrderCreateDTO orderCreateDTO);

    /**
     * 更新订单
     */
    OrderVO updateOrder(OrderUpdateDTO orderUpdateDTO);

    /**
     * 获取订单详情
     */
    OrderVO getOrderById(Long id);

    /**
     * 获取用户订单列表
     */
    List<OrderVO> getOrderListByUserId(Long userId);

    /**
     * 取消订单
     */
    OrderVO cancelOrder(Long id);

    /**
     * 支付订单
     */
    OrderVO payOrder(Long id, String paymentMethod);

}
