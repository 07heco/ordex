package com.orderx.product.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.math.BigDecimal;
import java.util.Date;

@Data
@TableName("flash_sale_product")
public class FlashSaleProduct {
    
    @TableId(type = IdType.AUTO)
    private Long id;
    
    private Long productId;
    
    private String imageUrl;
    
    private String productName;
    
    private BigDecimal flashSalePrice;
    
    private BigDecimal originalPrice;
    
    private Integer stock;
    
    private Integer sold;
    
    private Date startTime;
    
    private Date endTime;
    
    private Integer sortOrder;
    
    private Date createTime;
    
    private Date updateTime;
}
