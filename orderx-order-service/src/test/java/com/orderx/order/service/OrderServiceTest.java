package com.orderx.order.service;

import com.orderx.order.dto.OrderCreateDTO;
import com.orderx.order.dto.OrderUpdateDTO;
import com.orderx.order.vo.OrderVO;
import com.orderx.order.entity.Order;
import com.orderx.order.service.impl.OrderServiceImpl;
import com.orderx.order.mapper.OrderMapper;
import com.orderx.common.exception.BusinessException;
import com.orderx.common.errorcode.ErrorCode;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

public class OrderServiceTest {

    @Mock
    private OrderMapper orderMapper;

    @InjectMocks
    private OrderServiceImpl orderService;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testCreateOrder() {
        OrderCreateDTO orderCreateDTO = new OrderCreateDTO();
        orderCreateDTO.setUserId(1L);
        orderCreateDTO.setTotalAmount(new BigDecimal(100.00));
        orderCreateDTO.setAddress("北京市朝阳区");
        orderCreateDTO.setPhone("13800138000");
        orderCreateDTO.setReceiver("张三");
        orderCreateDTO.setRemark("测试订单");

        Order order = new Order();
        order.setId(1L);
        order.setOrderNo("ORDER20230701123456");
        order.setUserId(1L);
        order.setTotalAmount(new BigDecimal(100.00));
        order.setOrderStatus(1);
        order.setAddress("北京市朝阳区");
        order.setPhone("13800138000");
        order.setReceiver("张三");
        order.setRemark("测试订单");

        when(orderMapper.insert(any(Order.class))).thenReturn(1);
        when(orderMapper.selectById(anyLong())).thenReturn(order);

        OrderVO orderVO = orderService.createOrder(orderCreateDTO);

        assertNotNull(orderVO);
        assertEquals(1L, orderVO.getUserId());
        assertEquals(new BigDecimal(100.00), orderVO.getTotalAmount());
        assertEquals(1, orderVO.getOrderStatus());
        assertEquals("待支付", orderVO.getOrderStatusDesc());
    }

    @Test
    public void testUpdateOrder() {
        OrderUpdateDTO orderUpdateDTO = new OrderUpdateDTO();
        orderUpdateDTO.setId(1L);
        orderUpdateDTO.setOrderStatus(2);
        orderUpdateDTO.setPaymentMethod("支付宝");
        orderUpdateDTO.setTransactionId("TRADE123456");

        Order order = new Order();
        order.setId(1L);
        order.setOrderNo("ORDER20230701123456");
        order.setUserId(1L);
        order.setTotalAmount(new BigDecimal(100.00));
        order.setOrderStatus(1);

        when(orderMapper.selectById(1L)).thenReturn(order);
        when(orderMapper.updateById(any(Order.class))).thenReturn(1);

        OrderVO orderVO = orderService.updateOrder(orderUpdateDTO);

        assertNotNull(orderVO);
        assertEquals(2, orderVO.getOrderStatus());
        assertEquals("已支付", orderVO.getOrderStatusDesc());
        assertEquals("支付宝", orderVO.getPaymentMethod());
        assertEquals("TRADE123456", orderVO.getTransactionId());
    }

    @Test
    public void testUpdateOrder_OrderNotFound() {
        OrderUpdateDTO orderUpdateDTO = new OrderUpdateDTO();
        orderUpdateDTO.setId(1L);

        when(orderMapper.selectById(1L)).thenReturn(null);

        BusinessException exception = assertThrows(BusinessException.class, () -> {
            orderService.updateOrder(orderUpdateDTO);
        });

        assertEquals(ErrorCode.ORDER_NOT_FOUND, exception.getCode());
    }

    @Test
    public void testGetOrderById() {
        Order order = new Order();
        order.setId(1L);
        order.setOrderNo("ORDER20230701123456");
        order.setUserId(1L);
        order.setTotalAmount(new BigDecimal(100.00));
        order.setOrderStatus(1);

        when(orderMapper.selectById(1L)).thenReturn(order);

        OrderVO orderVO = orderService.getOrderById(1L);

        assertNotNull(orderVO);
        assertEquals(1L, orderVO.getId());
        assertEquals("ORDER20230701123456", orderVO.getOrderNo());
    }

    @Test
    public void testGetOrderById_OrderNotFound() {
        when(orderMapper.selectById(1L)).thenReturn(null);

        BusinessException exception = assertThrows(BusinessException.class, () -> {
            orderService.getOrderById(1L);
        });

        assertEquals(ErrorCode.ORDER_NOT_FOUND, exception.getCode());
    }

    @Test
    public void testGetOrderListByUserId() {
        List<OrderVO> orderVOList = orderService.getOrderListByUserId(1L);
        assertNotNull(orderVOList);
        assertTrue(orderVOList.isEmpty());
    }

    @Test
    public void testCancelOrder() {
        Order order = new Order();
        order.setId(1L);
        order.setOrderNo("ORDER20230701123456");
        order.setUserId(1L);
        order.setTotalAmount(new BigDecimal(100.00));
        order.setOrderStatus(1);

        when(orderMapper.selectById(1L)).thenReturn(order);
        when(orderMapper.updateById(any(Order.class))).thenReturn(1);

        OrderVO orderVO = orderService.cancelOrder(1L);

        assertNotNull(orderVO);
        assertEquals(4, orderVO.getOrderStatus());
        assertEquals("已取消", orderVO.getOrderStatusDesc());
    }

    @Test
    public void testCancelOrder_OrderNotFound() {
        when(orderMapper.selectById(1L)).thenReturn(null);

        BusinessException exception = assertThrows(BusinessException.class, () -> {
            orderService.cancelOrder(1L);
        });

        assertEquals(ErrorCode.ORDER_NOT_FOUND, exception.getCode());
    }

    @Test
    public void testCancelOrder_OrderStatusError() {
        Order order = new Order();
        order.setId(1L);
        order.setOrderStatus(2); // 已支付状态

        when(orderMapper.selectById(1L)).thenReturn(order);

        BusinessException exception = assertThrows(BusinessException.class, () -> {
            orderService.cancelOrder(1L);
        });

        assertEquals(ErrorCode.ORDER_STATUS_ERROR, exception.getCode());
    }

    @Test
    public void testPayOrder() {
        Order order = new Order();
        order.setId(1L);
        order.setOrderNo("ORDER20230701123456");
        order.setUserId(1L);
        order.setTotalAmount(new BigDecimal(100.00));
        order.setOrderStatus(1);

        when(orderMapper.selectById(1L)).thenReturn(order);
        when(orderMapper.updateById(any(Order.class))).thenReturn(1);

        OrderVO orderVO = orderService.payOrder(1L, "微信支付");

        assertNotNull(orderVO);
        assertEquals(2, orderVO.getOrderStatus());
        assertEquals("已支付", orderVO.getOrderStatusDesc());
        assertEquals("微信支付", orderVO.getPaymentMethod());
        assertNotNull(orderVO.getTransactionId());
    }

    @Test
    public void testPayOrder_OrderNotFound() {
        when(orderMapper.selectById(1L)).thenReturn(null);

        BusinessException exception = assertThrows(BusinessException.class, () -> {
            orderService.payOrder(1L, "微信支付");
        });

        assertEquals(ErrorCode.ORDER_NOT_FOUND, exception.getCode());
    }

    @Test
    public void testPayOrder_OrderStatusError() {
        Order order = new Order();
        order.setId(1L);
        order.setOrderStatus(2); // 已支付状态

        when(orderMapper.selectById(1L)).thenReturn(order);

        BusinessException exception = assertThrows(BusinessException.class, () -> {
            orderService.payOrder(1L, "微信支付");
        });

        assertEquals(ErrorCode.ORDER_STATUS_ERROR, exception.getCode());
    }

}
