package com.orderx.marketing.dto;

import lombok.Data;

@Data
public class CouponCreateDTO {
    private String couponCode;
    private String name;
    private String type;
    private Integer value;
    private Integer minOrderAmount;
    private Long templateId;
}