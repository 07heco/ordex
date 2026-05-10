package com.orderx.marketing.vo;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class CouponVO {
    private Long id;
    private Long userId;
    private String couponCode;
    private String name;
    private String type;
    private Integer value;
    private Integer minOrderAmount;
    private String status;
    private Long templateId;
    private LocalDateTime createTime;
    private LocalDateTime updateTime;
}