package com.orderx.common.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.servers.Server;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class SwaggerConfig {

    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("OrderX 分布式订单支付系统 API")
                        .version("1.0.0")
                        .description("OrderX 分布式订单支付系统接口文档，提供用户管理、商品管理、订单管理、支付管理、库存管理、优惠券管理、钱包管理等模块的API接口")
                        .contact(new Contact()
                                .name("OrderX Team")
                                .email("support@orderx.com")
                                .url("https://www.orderx.com"))
                        .license(new License()
                                .name("Apache 2.0")
                                .url("https://www.apache.org/licenses/LICENSE-2.0")))
                .servers(List.of(
                        new Server().url("http://localhost:8080").description("Gateway网关服务"),
                        new Server().url("http://localhost:8081").description("用户服务-直接访问"),
                        new Server().url("http://localhost:8083").description("商品服务-直接访问"),
                        new Server().url("http://localhost:8084").description("订单服务-直接访问"),
                        new Server().url("http://localhost:8085").description("支付服务-直接访问"),
                        new Server().url("http://localhost:8086").description("营销服务-直接访问"),
                        new Server().url("http://localhost:8087").description("钱包服务-直接访问"),
                        new Server().url("http://localhost:8088").description("库存服务-直接访问")
                ));
    }
}