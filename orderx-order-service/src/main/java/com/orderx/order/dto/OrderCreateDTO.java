package com.orderx.order.dto;

import lombok.Data;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import java.math.BigDecimal;
import java.util.List;

@Data
public class OrderCreateDTO {

    @NotNull(message = "用户ID不能为空")
    private Long userId;

    @NotNull(message = "总金额不能为空")
    private BigDecimal totalAmount;

    @NotBlank(message = "地址不能为空")
    private String address;

    @NotBlank(message = "电话不能为空")
    private String phone;

    @NotBlank(message = "收货人不能为空")
    private String receiver;

    private String remark;

    private List<OrderItemDTO> orderItems;

    @Data
    public static class OrderItemDTO {
        @NotNull(message = "商品ID不能为空")
        private Long productId;

        @NotNull(message = "商品数量不能为空")
        private Integer quantity;

        @NotNull(message = "商品单价不能为空")
        private BigDecimal price;
    }

}
