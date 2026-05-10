package com.orderx.gateway.config;

import com.orderx.gateway.filter.InventoryCheckFilter;
import com.orderx.gateway.filter.LoginCheckFilter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.Arrays;

@Configuration
@ConditionalOnProperty(name = "gateway.custom-routes.enabled", havingValue = "true", matchIfMissing = false)
public class GatewayConfig {

    private final InventoryCheckFilter inventoryCheckFilter;
    private final LoginCheckFilter loginCheckFilter;
    
    @Autowired
    public GatewayConfig(InventoryCheckFilter inventoryCheckFilter, LoginCheckFilter loginCheckFilter) {
        this.inventoryCheckFilter = inventoryCheckFilter;
        this.loginCheckFilter = loginCheckFilter;
    }

    @Bean
    public RouteLocator customRouteLocator(RouteLocatorBuilder builder) {
        // 配置登录检查过滤器
        LoginCheckFilter.Config loginConfig = new LoginCheckFilter.Config();
        loginConfig.setExcludePaths(Arrays.asList("/api/user/login", "/api/user/register"));
        
        return builder.routes()
                // 用户服务路由 (端口8081)
                .route("user-service", r -> r
                        .path("/api/user/**")
                        .filters(f -> f
                                .filter(loginCheckFilter.apply(loginConfig)))
                        .uri("http://localhost:8081"))
                // 商品服务路由 (端口8082)
                .route("product-service", r -> r
                        .path("/api/product/**")
                        .uri("http://localhost:8082"))
                // 库存服务路由 (端口8083)
                .route("stock-service", r -> r
                        .path("/api/stock/**")
                        .uri("http://localhost:8083"))
                // 订单服务路由 (端口8084)，添加库存校验过滤器和登录检查过滤器
                .route("order-service", r -> r
                        .path("/api/order/**")
                        .filters(f -> f
                                .filter(loginCheckFilter.apply(loginConfig))
                                .filter(inventoryCheckFilter.apply(new InventoryCheckFilter.Config())))
                        .uri("http://localhost:8084"))
                // 支付服务路由 (端口8085)
                .route("payment-service", r -> r
                        .path("/api/pay/**")
                        .filters(f -> f
                                .filter(loginCheckFilter.apply(loginConfig)))
                        .uri("http://localhost:8085"))
                // 优惠券服务路由 (端口8086)
                .route("coupon-service", r -> r
                        .path("/api/coupons/**", "/api/coupon-templates/**")
                        .uri("http://localhost:8086"))
                .build();
    }

}