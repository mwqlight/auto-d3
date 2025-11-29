package com.enterprise.core.common.util;

import java.time.LocalDateTime;

/**
 * 统一响应工具类
 */
public class ResponseUtil {
    
    /**
     * 成功响应
     */
    public static <T> ResponseEntity<T> success(T data) {
        return new ResponseEntity<>(200, "操作成功", data, LocalDateTime.now().toInstant(java.time.ZoneOffset.UTC).toEpochMilli());
    }
    
    /**
     * 失败响应
     */
    public static <T> ResponseEntity<T> error(int code, String message) {
        return new ResponseEntity<>(code, message, null, LocalDateTime.now().toInstant(java.time.ZoneOffset.UTC).toEpochMilli());
    }
    
    /**
     * 业务异常响应
     */
    public static <T> ResponseEntity<T> businessError(String message) {
        return new ResponseEntity<>(500, message, null, LocalDateTime.now().toInstant(java.time.ZoneOffset.UTC).toEpochMilli());
    }
}