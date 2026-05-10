package com.orderx.order.service.impl;

import com.orderx.order.dto.OrderCreateDTO;
import com.orderx.order.dto.OrderUpdateDTO;
import com.orderx.order.feign.UserServiceFeign;
import com.orderx.order.feign.WalletServiceFeign;
import com.orderx.order.vo.OrderVO;
import com.orderx.order.entity.Order;
import com.orderx.order.mapper.OrderMapper;
import com.orderx.order.service.OrderService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.orderx.common.exception.BusinessException;
import com.orderx.common.errorcode.ErrorCode;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.UUID;

@Service
public class OrderServiceImpl extends ServiceImpl<OrderMapper, Order> implements OrderService {

    private final UserServiceFeign userServiceFeign;
    private final WalletServiceFeign walletServiceFeign;

    public OrderServiceImpl(UserServiceFeign userServiceFeign, WalletServiceFeign walletServiceFeign) {
        this.userServiceFeign = userServiceFeign;
        this.walletServiceFeign = walletServiceFeign;
    }

    @Override
    public OrderVO createOrder(OrderCreateDTO orderCreateDTO) {
        // 生成订单号
        String orderNo = generateOrderNo();

        // 创建订单实体
        Order order = new Order();
        order.setOrderNo(orderNo);
        order.setUserId(orderCreateDTO.getUserId());
        order.setTotalAmount(orderCreateDTO.getTotalAmount());
        order.setOrderStatus(1); // 待支付
        order.setAddress(orderCreateDTO.getAddress());
        order.setPhone(orderCreateDTO.getPhone());
        order.setReceiver(orderCreateDTO.getReceiver());
        order.setRemark(orderCreateDTO.getRemark());
        order.setCreateTime(new Date());
        order.setUpdateTime(new Date());

        // 保存订单
        save(order);

        // 模拟保存订单商品
        // 实际项目中需要保存到order_item表

        // 构建返回VO
        return buildOrderVO(order);
    }

    @Override
    public OrderVO updateOrder(OrderUpdateDTO orderUpdateDTO) {
        // 根据ID查询订单
        Order order = getById(orderUpdateDTO.getId());
        if (order == null) {
            throw new BusinessException(ErrorCode.ORDER_NOT_FOUND.getCode(), ErrorCode.ORDER_NOT_FOUND.getMessage());
        }

        // 更新订单状态
        if (orderUpdateDTO.getOrderStatus() != null) {
            order.setOrderStatus(orderUpdateDTO.getOrderStatus());
        }

        // 更新支付方式
        if (orderUpdateDTO.getPaymentMethod() != null) {
            order.setPaymentMethod(orderUpdateDTO.getPaymentMethod());
        }

        // 更新交易ID
        if (orderUpdateDTO.getTransactionId() != null) {
            order.setTransactionId(orderUpdateDTO.getTransactionId());
        }

        // 保存更新
        updateById(order);

        // 构建返回VO
        return buildOrderVO(order);
    }

    @Override
    public OrderVO getOrderById(Long id) {
        // 根据ID查询订单
        Order order = getById(id);
        if (order == null) {
            throw new BusinessException(ErrorCode.ORDER_NOT_FOUND.getCode(), ErrorCode.ORDER_NOT_FOUND.getMessage());
        }

        // 构建返回VO
        return buildOrderVO(order);
    }

    @Override
    public List<OrderVO> getOrderListByUserId(Long userId) {
        // 模拟查询用户订单列表
        // 实际项目中需要根据userId查询数据库
        List<OrderVO> orderVOList = new ArrayList<>();
        return orderVOList;
    }

    @Override
    public OrderVO cancelOrder(Long id) {
        // 根据ID查询订单
        Order order = getById(id);
        if (order == null) {
            throw new BusinessException(ErrorCode.ORDER_NOT_FOUND.getCode(), ErrorCode.ORDER_NOT_FOUND.getMessage());
        }

        // 检查订单状态
        if (order.getOrderStatus() != 1) { // 只有待支付的订单可以取消
            throw new BusinessException(ErrorCode.ORDER_STATUS_ERROR.getCode(), ErrorCode.ORDER_STATUS_ERROR.getMessage());
        }

        // 更新订单状态为已取消
        order.setOrderStatus(4); // 已取消
        updateById(order);

        // 构建返回VO
        return buildOrderVO(order);
    }

    @Override
    public OrderVO payOrder(Long id, String paymentMethod) {
        // 根据ID查询订单
        Order order = getById(id);
        if (order == null) {
            throw new BusinessException(ErrorCode.ORDER_NOT_FOUND.getCode(), ErrorCode.ORDER_NOT_FOUND.getMessage());
        }

        // 检查订单状态
        if (order.getOrderStatus() != 1) { // 只有待支付的订单可以支付
            throw new BusinessException(ErrorCode.ORDER_STATUS_ERROR.getCode(), ErrorCode.ORDER_STATUS_ERROR.getMessage());
        }

        // 如果是余额支付，调用钱包服务
        if ("balance".equals(paymentMethod)) {
            WalletServiceFeign.WalletPayRequest request = new WalletServiceFeign.WalletPayRequest();
            request.setUserId(order.getUserId());
            request.setAmount(order.getTotalAmount());
            request.setOrderNo(order.getOrderNo());
            request.setRemark("订单支付");
            boolean payResult = walletServiceFeign.pay(request);
            if (!payResult) {
                throw new BusinessException(ErrorCode.PAYMENT_FAILED.getCode(), ErrorCode.PAYMENT_FAILED.getMessage());
            }
        }

        // 更新订单状态为已支付
        order.setOrderStatus(2); // 已支付
        order.setPaymentMethod(paymentMethod);
        order.setTransactionId(UUID.randomUUID().toString());
        updateById(order);

        // 支付成功后增加用户积分（每消费1元获得1个积分）
        try {
            int points = order.getTotalAmount().intValue();
            userServiceFeign.updatePoints(order.getUserId(), points);
        } catch (Exception e) {
            // 积分更新失败不影响订单支付
            System.err.println("积分更新失败: " + e.getMessage());
        }

        // 构建返回VO
        return buildOrderVO(order);
    }

    /**
     * 生成订单号
     */
    private String generateOrderNo() {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyyMMddHHmmss");
        String timeStr = LocalDateTime.now().format(formatter);
        String randomStr = UUID.randomUUID().toString().substring(0, 6);
        return "ORDER" + timeStr + randomStr;
    }

    /**
     * 构建订单VO
     */
    private OrderVO buildOrderVO(Order order) {
        OrderVO orderVO = new OrderVO();
        orderVO.setId(order.getId());
        orderVO.setOrderNo(order.getOrderNo());
        orderVO.setUserId(order.getUserId());
        orderVO.setTotalAmount(order.getTotalAmount());
        orderVO.setOrderStatus(order.getOrderStatus());
        orderVO.setOrderStatusDesc(getOrderStatusDesc(order.getOrderStatus()));
        orderVO.setPaymentMethod(order.getPaymentMethod());
        orderVO.setAddress(order.getAddress());
        orderVO.setPhone(order.getPhone());
        orderVO.setReceiver(order.getReceiver());
        orderVO.setRemark(order.getRemark());
        orderVO.setTransactionId(order.getTransactionId());
        orderVO.setCreateTime(order.getCreateTime() != null ? order.getCreateTime().toString() : null);

        // 模拟订单商品
        List<OrderVO.OrderItemVO> orderItemVOList = new ArrayList<>();
        orderVO.setOrderItems(orderItemVOList);

        return orderVO;
    }

    /**
     * 获取订单状态描述
     */
    private String getOrderStatusDesc(Integer orderStatus) {
        switch (orderStatus) {
            case 1:
                return "待支付";
            case 2:
                return "已支付";
            case 3:
                return "已完成";
            case 4:
                return "已取消";
            default:
                return "未知状态";
        }
    }

}
