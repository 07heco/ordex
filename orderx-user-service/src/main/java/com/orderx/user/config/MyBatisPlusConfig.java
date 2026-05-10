package com.orderx.user.config;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.context.annotation.Configuration;

@Configuration
@MapperScan(basePackages = "com.orderx.user.mapper")
public class MyBatisPlusConfig {
}