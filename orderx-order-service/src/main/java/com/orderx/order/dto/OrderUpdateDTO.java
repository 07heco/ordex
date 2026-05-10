package com.orderx.order.dto;

import lombok.Data;

import javax.validation.constraints.NotNull;

@Data
public class OrderUpdateDTO {

    @NotNull(message = "订单ID不能为空")
    private Long id;

    private Integer orderStatus;

    private String paymentMethod;

    private String transactionId;

}
