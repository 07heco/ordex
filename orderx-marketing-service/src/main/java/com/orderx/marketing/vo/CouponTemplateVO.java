package com.orderx.marketing.vo;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class CouponTemplateVO {
    private Long id;
    private String name;
    private String type;
    private Integer value;
    private Integer minOrderAmount;
    private Integer totalCount;
    private Integer issuedCount;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private String status;
    private LocalDateTime createTime;
    private LocalDateTime updateTime;
}