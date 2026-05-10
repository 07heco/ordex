package com.orderx.gateway.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.ClassPathResource;
import org.springframework.data.redis.core.ReactiveRedisTemplate;
import org.springframework.data.redis.core.script.DefaultRedisScript;
import org.springframework.data.redis.serializer.StringRedisSerializer;
import org.springframework.scripting.support.ResourceScriptSource;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Mono;

@Service
public class InventoryCheckService {

    private static final String STOCK_KEY_PREFIX = "stock";
    private static final int SHARD_COUNT = 10;
    
    private final DefaultRedisScript<Long> inventoryCheckScript;
    private final ReactiveRedisTemplate<String, String> reactiveRedisTemplate;
    
    @Autowired
    public InventoryCheckService(ReactiveRedisTemplate<String, String> reactiveRedisTemplate) {
        this.reactiveRedisTemplate = reactiveRedisTemplate;
        
        // 加载Lua脚本
        this.inventoryCheckScript = new DefaultRedisScript<>();
        this.inventoryCheckScript.setScriptSource(new ResourceScriptSource(new ClassPathResource("lua/inventory_check.lua")));
        this.inventoryCheckScript.setResultType(Long.class);
    }
    
    private final StringRedisSerializer stringRedisSerializer = new StringRedisSerializer();
    
    /**
     * 检查库存是否充足
     * @param productId 商品ID
     * @param quantity 购买数量
     * @return true表示库存充足，false表示库存不足
     */
    public Mono<Boolean> checkInventory(String productId, int quantity) {
        // 准备脚本参数
        java.util.List<String> keys = java.util.Collections.singletonList(STOCK_KEY_PREFIX);
        java.util.List<String> args = java.util.Arrays.asList(productId, String.valueOf(quantity), String.valueOf(SHARD_COUNT));
        
        // 执行Lua脚本
        return reactiveRedisTemplate.execute(inventoryCheckScript, keys, args)
                .next()
                .map(result -> result == 1);
    }
    
    /**
     * 初始化库存（用于测试）
     * @param productId 商品ID
     * @param stock 库存数量
     * @return 操作结果
     */
    public Mono<Boolean> initStock(String productId, int stock) {
        // 为每个分片初始化库存
        for (int i = 1; i <= SHARD_COUNT; i++) {
            String stockKey = STOCK_KEY_PREFIX + ":" + productId + ":" + i;
            reactiveRedisTemplate.opsForValue().set(stockKey, String.valueOf(stock / SHARD_COUNT)).subscribe();
        }
        return Mono.just(true);
    }
}