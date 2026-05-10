package com.orderx.marketing.dto;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class CouponTemplateUpdateDTO {
    private Long id;
    private String name;
    private Integer value;
    private Integer minOrderAmount;
    private Integer totalCount;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private String status;
}