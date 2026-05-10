package com.orderx.marketing.dto;

import lombok.Data;

@Data
public class CouponUpdateDTO {
    private Long id;
    private String status;
    private String name;
    private Integer minOrderAmount;
}