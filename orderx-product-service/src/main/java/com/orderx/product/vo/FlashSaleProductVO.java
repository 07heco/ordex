package com.orderx.product.vo;

import lombok.Data;

import java.math.BigDecimal;
import java.util.Date;

@Data
public class FlashSaleProductVO {
    private Long id;
    private Long productId;
    private String productName;
    private String imageUrl;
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
