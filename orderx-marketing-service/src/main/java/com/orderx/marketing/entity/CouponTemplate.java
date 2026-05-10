package com.orderx.marketing.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import com.orderx.common.entity.BaseEntity;
import lombok.Data;
import lombok.EqualsAndHashCode;

import java.time.LocalDateTime;

@Data
@EqualsAndHashCode(callSuper = true)
@TableName("coupon_template")
public class CouponTemplate extends BaseEntity {
    @TableId(type = IdType.AUTO)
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
}