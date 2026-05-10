package com.orderx.product.vo;

import lombok.Data;

import java.math.BigDecimal;
import java.util.Date;

@Data
public class ProductVO {
    private Long id;
    private String productName;
    private String description;
    private BigDecimal price;
    private Integer stock;
    private String category;
    private String brand;
    private String imageUrl;
    private Integer status;
    private Date createTime;
    private Date updateTime;
}
