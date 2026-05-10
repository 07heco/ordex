package com.orderx.common.constant;

public class Constants {
    
    /**
     * 成功状态码
     */
    public static final int SUCCESS_CODE = 200;
    
    /**
     * 失败状态码
     */
    public static final int FAIL_CODE = 500;
    
    /**
     * 未授权状态码
     */
    public static final int UNAUTHORIZED_CODE = 401;
    
    /**
     * 禁止访问状态码
     */
    public static final int FORBIDDEN_CODE = 403;
    
    /**
     * 资源不存在状态码
     */
    public static final int NOT_FOUND_CODE = 404;
    
    /**
     * 成功消息
     */
    public static final String SUCCESS_MESSAGE = "success";
    
    /**
     * 失败消息
     */
    public static final String FAIL_MESSAGE = "fail";
    
    /**
     * JWT令牌前缀
     */
    public static final String JWT_TOKEN_PREFIX = "Bearer ";
    
    /**
     * JWT令牌头
     */
    public static final String JWT_TOKEN_HEADER = "Authorization";
    
    /**
     * 用户ID键
     */
    public static final String USER_ID_KEY = "userId";
    
    /**
     * 用户名键
     */
    public static final String USERNAME_KEY = "username";
    
    /**
     * 订单状态：待支付
     */
    public static final int ORDER_STATUS_PENDING = 1;
    
    /**
     * 订单状态：已支付
     */
    public static final int ORDER_STATUS_PAID = 2;
    
    /**
     * 订单状态：已发货
     */
    public static final int ORDER_STATUS_SHIPPED = 3;
    
    /**
     * 订单状态：已完成
     */
    public static final int ORDER_STATUS_COMPLETED = 4;
    
    /**
     * 订单状态：已取消
     */
    public static final int ORDER_STATUS_CANCELLED = 5;
    
    /**
     * 支付状态：待支付
     */
    public static final int PAY_STATUS_PENDING = 1;
    
    /**
     * 支付状态：已支付
     */
    public static final int PAY_STATUS_PAID = 2;
    
    /**
     * 支付状态：支付失败
     */
    public static final int PAY_STATUS_FAILED = 3;
    
    /**
     * 库存状态：可用
     */
    public static final int STOCK_STATUS_AVAILABLE = 1;
    
    /**
     * 库存状态：不可用
     */
    public static final int STOCK_STATUS_UNAVAILABLE = 0;
}