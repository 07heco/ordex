package com.orderx.user.vo;

import lombok.Data;

import java.util.Date;

@Data
public class UserVO {
    private Long id;
    private String username;
    private String phone;
    private String email;
    private Integer status;
    private String avatar;
    private Integer points;
    private Date createTime;
    private Date updateTime;
}