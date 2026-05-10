package com.orderx.common.utils;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;

import java.util.Date;
import java.util.HashMap;
import java.util.Map;

/**
 * JWT工具类
 */
public class JwtUtil {
    
    /**
     * 密钥
     */
    private static final String SECRET_KEY = "orderx_secret_key";
    
    /**
     * 过期时间（毫秒）
     */
    private static final long EXPIRE_TIME = 24 * 60 * 60 * 1000;
    
    /**
     * 生成JWT令牌
     */
    public static String generateToken(Long userId, String username) {
        // 暂时返回模拟token
        return "mock_token_" + userId;
    }
    
    /**
     * 解析JWT令牌
     */
    public static Claims parseToken(String token) {
        // 暂时返回null
        return null;
    }
    
    /**
     * 从令牌中获取用户ID
     */
    public static Long getUserId(String token) {
        // 暂时返回1
        return 1L;
    }
    
    /**
     * 从令牌中获取用户名
     */
    public static String getUsername(String token) {
        // 暂时返回test
        return "test";
    }
}