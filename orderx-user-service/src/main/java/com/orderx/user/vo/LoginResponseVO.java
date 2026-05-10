package com.orderx.user.vo;

import lombok.Data;

@Data
public class LoginResponseVO {
    private UserVO user;
    private String token;
}