package com.orderx.gateway.filter;

import com.orderx.gateway.service.InventoryCheckService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cloud.gateway.filter.GatewayFilter;
import org.springframework.cloud.gateway.filter.factory.AbstractGatewayFilterFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.BodyInserters;
import org.springframework.web.reactive.function.client.ClientResponse;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

import java.util.Arrays;
import java.util.List;

@Component
public class InventoryCheckFilter extends AbstractGatewayFilterFactory<InventoryCheckFilter.Config> {

    private final InventoryCheckService inventoryCheckService;
    
    @Autowired
    public InventoryCheckFilter(InventoryCheckService inventoryCheckService) {
        super(Config.class);
        this.inventoryCheckService = inventoryCheckService;
    }
    
    @Override
    public GatewayFilter apply(Config config) {
        return (exchange, chain) -> {
            // 只对订单创建请求进行拦截
            if (exchange.getRequest().getURI().getPath().contains("/order/create")) {
                return exchange.getRequest().getBody()
                        .collectList()
                        .flatMap(dataBuffers -> {
                            // 解析请求体，提取商品ID和数量
                            // 这里简化处理，实际项目中需要根据具体请求格式解析
                            String productId = "1001"; // 示例商品ID
                            int quantity = 1; // 示例购买数量
                            
                            // 检查库存
                            return inventoryCheckService.checkInventory(productId, quantity)
                                    .flatMap(isSufficient -> {
                                        if (isSufficient) {
                                            // 库存充足，继续处理请求
                                            return chain.filter(exchange);
                                        } else {
                                            // 库存不足，返回错误响应
                                            exchange.getResponse().setStatusCode(org.springframework.http.HttpStatus.BAD_REQUEST);
                                            return exchange.getResponse().writeWith(
                                                    Mono.just(exchange.getResponse().bufferFactory().wrap(
                                                            "{\"code\": 400, \"message\": \"库存不足\"}".getBytes()))
                                            );
                                        }
                                    });
                        });
            } else {
                // 非订单创建请求，直接放行
                return chain.filter(exchange);
            }
        };
    }
    
    @Override
    public List<String> shortcutFieldOrder() {
        return Arrays.asList("enabled");
    }
    
    public static class Config {
        private boolean enabled;
        
        public boolean isEnabled() {
            return enabled;
        }
        
        public void setEnabled(boolean enabled) {
            this.enabled = enabled;
        }
    }
}