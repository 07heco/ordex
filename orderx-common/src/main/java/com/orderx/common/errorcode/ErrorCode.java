package com.orderx.common.errorcode;

public enum ErrorCode {
    
    /**
     * 系统错误
     */
    SYSTEM_ERROR(500, "系统内部错误"),
    
    /**
     * 参数错误
     */
    PARAM_ERROR(400, "参数错误"),
    
    /**
     * 未授权
     */
    UNAUTHORIZED(401, "未授权"),
    
    /**
     * 禁止访问
     */
    FORBIDDEN(403, "禁止访问"),
    
    /**
     * 资源不存在
     */
    NOT_FOUND(404, "资源不存在"),
    
    /**
     * 用户不存在
     */
    USER_NOT_FOUND(1001, "用户不存在"),
    
    /**
     * 用户已存在
     */
    USER_EXIST(1002, "用户已存在"),
    
    /**
     * 密码错误
     */
    PASSWORD_ERROR(1003, "密码错误"),
    
    /**
     * 用户名已存在
     */
    USERNAME_EXIST(1004, "用户名已存在"),
    
    /**
     * 手机号已存在
     */
    PHONE_EXIST(1005, "手机号已存在"),
    
    /**
     * 用户状态错误
     */
    USER_STATUS_ERROR(1006, "用户状态错误"),
    
    /**
     * 商品不存在
     */
    PRODUCT_NOT_FOUND(2001, "商品不存在"),
    
    /**
     * 商品库存不足
     */
    PRODUCT_STOCK_INSUFFICIENT(2002, "商品库存不足"),
    
    /**
     * 订单不存在
     */
    ORDER_NOT_FOUND(3001, "订单不存在"),
    
    /**
     * 订单状态错误
     */
    ORDER_STATUS_ERROR(3002, "订单状态错误"),
    
    /**
     * 支付失败
     */
    PAYMENT_FAILED(4001, "支付失败"),
    
    /**
     * 库存锁定失败
     */
    STOCK_LOCK_FAILED(5001, "库存锁定失败"),
    
    /**
     * 库存释放失败
     */
    STOCK_RELEASE_FAILED(5002, "库存释放失败");
    
    /**
     * 错误码
     */
    private final int code;
    
    /**
     * 错误信息
     */
    private final String message;
    
    ErrorCode(int code, String message) {
        this.code = code;
        this.message = message;
    }
    
    public int getCode() {
        return code;
    }
    
    public String getMessage() {
        return message;
    }
}