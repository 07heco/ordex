package com.orderx.user.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.math.BigDecimal;
import java.util.Date;

@Data
@TableName("coupon_template")
public class CouponTemplate {
    
    @TableId(type = IdType.AUTO)
    private Long id;
    
    private String name;
    
    private String type;
    
    private BigDecimal amount;
    
    private BigDecimal minSpend;
    
    private Integer totalCount;
    
    private Integer usedCount;
    
    private Date receiveStartTime;
    
    private Date receiveEndTime;
    
    private Integer validDays;
    
    private Integer status;
    
    private Date createTime;
    
    private Date updateTime;
}
