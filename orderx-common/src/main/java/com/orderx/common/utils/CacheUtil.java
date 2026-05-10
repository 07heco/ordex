package com.orderx.common.utils;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.Cache;
import org.springframework.cache.CacheManager;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Component;

import java.util.Objects;
import java.util.concurrent.TimeUnit;

@Component
public class CacheUtil {

    @Autowired
    private CacheManager caffeineCacheManager;

    @Autowired
    private CacheManager redisCacheManager;

    @Autowired
    private RedisTemplate<String, Object> redisTemplate;

    private static final String CACHE_PREFIX = "orderx:";

    public <T> T get(String key, Class<T> clazz) {
        // 先从本地缓存获取
        Cache caffeineCache = caffeineCacheManager.getCache("local");
        if (caffeineCache != null) {
            Cache.ValueWrapper valueWrapper = caffeineCache.get(key);
            if (valueWrapper != null) {
                return clazz.cast(valueWrapper.get());
            }
        }

        // 本地缓存未命中，从Redis获取
        Cache redisCache = redisCacheManager.getCache("redis");
        if (redisCache != null) {
            Cache.ValueWrapper valueWrapper = redisCache.get(key);
            if (valueWrapper != null) {
                T value = clazz.cast(valueWrapper.get());
                // 将Redis中的值同步到本地缓存
                if (caffeineCache != null) {
                    caffeineCache.put(key, value);
                }
                return value;
            }
        }

        return null;
    }

    public void put(String key, Object value, long expireTime, TimeUnit timeUnit) {
        // 写入本地缓存
        Cache caffeineCache = caffeineCacheManager.getCache("local");
        if (caffeineCache != null) {
            caffeineCache.put(key, value);
        }

        // 写入Redis
        Cache redisCache = redisCacheManager.getCache("redis");
        if (redisCache != null) {
            redisCache.put(key, value);
        }

        // 使用RedisTemplate设置过期时间
        redisTemplate.opsForValue().set(CACHE_PREFIX + key, value, expireTime, timeUnit);
    }

    public void put(String key, Object value) {
        put(key, value, 30, TimeUnit.MINUTES);
    }

    public void delete(String key) {
        // 删除本地缓存
        Cache caffeineCache = caffeineCacheManager.getCache("local");
        if (caffeineCache != null) {
            caffeineCache.evict(key);
        }

        // 删除Redis缓存
        Cache redisCache = redisCacheManager.getCache("redis");
        if (redisCache != null) {
            redisCache.evict(key);
        }

        // 使用RedisTemplate删除
        redisTemplate.delete(CACHE_PREFIX + key);
    }

    public boolean exists(String key) {
        // 先检查本地缓存
        Cache caffeineCache = caffeineCacheManager.getCache("local");
        if (caffeineCache != null) {
            Cache.ValueWrapper valueWrapper = caffeineCache.get(key);
            if (valueWrapper != null) {
                return true;
            }
        }

        // 检查Redis
        return Boolean.TRUE.equals(redisTemplate.hasKey(CACHE_PREFIX + key));
    }

    public void clear() {
        // 清除本地缓存
        Cache caffeineCache = caffeineCacheManager.getCache("local");
        if (caffeineCache != null) {
            caffeineCache.clear();
        }

        // 清除Redis缓存中orderx前缀的所有键
        redisTemplate.delete(redisTemplate.keys(CACHE_PREFIX + "*"));
    }
}
