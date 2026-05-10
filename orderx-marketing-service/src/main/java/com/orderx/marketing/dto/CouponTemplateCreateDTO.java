package com.orderx.marketing.dto;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class CouponTemplateCreateDTO {
    private String name;
    private String type;
    private Integer value;
    private Integer minOrderAmount;
    private Integer totalCount;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
}