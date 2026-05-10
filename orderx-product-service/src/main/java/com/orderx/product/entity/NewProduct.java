package com.orderx.product.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.util.Date;

@Data
@TableName("new_product")
public class NewProduct {
    
    @TableId(type = IdType.AUTO)
    private Long id;
    
    private Long productId;
    
    private Integer sortOrder;
    
    private Date createTime;
}
