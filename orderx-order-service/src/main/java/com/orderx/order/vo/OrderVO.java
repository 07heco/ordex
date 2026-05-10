package com.orderx.order.vo;

import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

@Data
public class OrderVO {

    private Long id;

    private String orderNo;

    private Long userId;

    private BigDecimal totalAmount;

    private Integer orderStatus;

    private String orderStatusDesc;

    private String paymentMethod;

    private String address;

    private String phone;

    private String receiver;

    private String remark;

    private String transactionId;

    private String createTime;

    private List<OrderItemVO> orderItems;

    @Data
    public static class OrderItemVO {
        private Long id;

        private Long orderId;

        private Long productId;

        private String productName;

        private Integer quantity;

        private BigDecimal price;

        private BigDecimal totalPrice;
    }

}
