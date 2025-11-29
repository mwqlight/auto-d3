package com.enterprise.auth.service;

import com.enterprise.auth.dto.request.LoginRequest;
import com.enterprise.auth.dto.request.RegisterRequest;
import com.enterprise.auth.dto.response.AuthResponse;

/**
 * 认证服务接口
 */
public interface AuthService {
    
    /**
     * 用户登录
     * @param loginRequest 登录请求
     * @return 认证响应
     */
    AuthResponse login(LoginRequest loginRequest);
    
    /**
     * 用户注册
     * @param registerRequest 注册请求
     */
    void register(RegisterRequest registerRequest);
}