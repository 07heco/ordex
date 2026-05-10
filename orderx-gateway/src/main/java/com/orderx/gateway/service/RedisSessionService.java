package com.orderx.gateway.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.ReactiveRedisTemplate;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Mono;

import java.time.Duration;

@Service
public class RedisSessionService {

    private static final String SESSION_PREFIX = "session:";
    private static final String BLACKLIST_PREFIX = "blacklist:";
    private static final Duration SESSION_EXPIRE_TIME = Duration.ofHours(1); // 1小时

    private final ReactiveRedisTemplate<String, Object> redisTemplate;

    @Autowired
    public RedisSessionService(ReactiveRedisTemplate<String, Object> redisTemplate) {
        this.redisTemplate = redisTemplate;
    }

    /**
     * 保存用户登录态
     * @param sessionId 会话ID
     * @param userId 用户ID
     * @return 是否保存成功
     */
    public Mono<Boolean> saveSession(String sessionId, Long userId) {
        String key = SESSION_PREFIX + sessionId;
        return redisTemplate.opsForValue().set(key, userId, SESSION_EXPIRE_TIME);
    }

    /**
     * 获取用户ID
     * @param sessionId 会话ID
     * @return 用户ID
     */
    public Mono<Long> getUserId(String sessionId) {
        String key = SESSION_PREFIX + sessionId;
        return redisTemplate.opsForValue().get(key).map(obj -> (Long) obj);
    }

    /**
     * 刷新会话过期时间
     * @param sessionId 会话ID
     * @return 是否刷新成功
     */
    public Mono<Boolean> refreshSession(String sessionId) {
        String key = SESSION_PREFIX + sessionId;
        return redisTemplate.expire(key, SESSION_EXPIRE_TIME);
    }

    /**
     * 移除会话
     * @param sessionId 会话ID
     * @return 是否移除成功
     */
    public Mono<Boolean> removeSession(String sessionId) {
        String key = SESSION_PREFIX + sessionId;
        return redisTemplate.delete(key).map(deleted -> deleted > 0);
    }

    /**
     * 添加用户到黑名单
     * @param userId 用户ID
     * @return 是否添加成功
     */
    public Mono<Boolean> addToBlacklist(Long userId) {
        String key = BLACKLIST_PREFIX + userId;
        return redisTemplate.opsForValue().set(key, true);
    }

    /**
     * 从黑名单中移除用户
     * @param userId 用户ID
     * @return 是否移除成功
     */
    public Mono<Boolean> removeFromBlacklist(Long userId) {
        String key = BLACKLIST_PREFIX + userId;
        return redisTemplate.delete(key).map(deleted -> deleted > 0);
    }

    /**
     * 检查用户是否在黑名单中
     * @param userId 用户ID
     * @return 是否在黑名单中
     */
    public Mono<Boolean> isInBlacklist(Long userId) {
        String key = BLACKLIST_PREFIX + userId;
        return redisTemplate.hasKey(key);
    }

    /**
     * 检查会话是否有效
     * @param sessionId 会话ID
     * @return 是否有效
     */
    public Mono<Boolean> isSessionValid(String sessionId) {
        String key = SESSION_PREFIX + sessionId;
        return redisTemplate.hasKey(key);
    }
}
