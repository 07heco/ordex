package com.orderx.common.utils;

import java.text.SimpleDateFormat;
import java.util.Date;

public class DateUtil {
    
    /**
     * 标准日期格式
     */
    private static final String STANDARD_FORMAT = "yyyy-MM-dd HH:mm:ss";
    
    /**
     * 日期格式
     */
    private static final String DATE_FORMAT = "yyyy-MM-dd";
    
    /**
     * 时间格式
     */
    private static final String TIME_FORMAT = "HH:mm:ss";
    
    /**
     * 格式化日期时间
     */
    public static String formatDateTime(Date date) {
        SimpleDateFormat sdf = new SimpleDateFormat(STANDARD_FORMAT);
        return sdf.format(date);
    }
    
    /**
     * 格式化日期
     */
    public static String formatDate(Date date) {
        SimpleDateFormat sdf = new SimpleDateFormat(DATE_FORMAT);
        return sdf.format(date);
    }
    
    /**
     * 格式化时间
     */
    public static String formatTime(Date date) {
        SimpleDateFormat sdf = new SimpleDateFormat(TIME_FORMAT);
        return sdf.format(date);
    }
    
    /**
     * 获取当前日期时间
     */
    public static Date getCurrentDateTime() {
        return new Date();
    }
    
    /**
     * 获取当前日期时间字符串
     */
    public static String getCurrentDateTimeString() {
        return formatDateTime(new Date());
    }
}