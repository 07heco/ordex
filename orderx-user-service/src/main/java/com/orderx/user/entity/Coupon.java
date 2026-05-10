package com.orderx.user.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.util.Date;

@Data
@TableName("coupon")
public class Coupon {
    
    @TableId(type = IdType.AUTO)
    private Long id;
    
    private Long userId;
    
    private Long couponTemplateId;
    
    private String couponCode;
    
    private String status;
    
    private Date useTime;
    
    private Date expireTime;
    
    private Date createTime;
    
    private Date updateTime;
}
