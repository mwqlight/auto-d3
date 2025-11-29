package com.enterprise.auth.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;

/**
 * 登录请求DTO
 */
@Schema(description = "登录请求")
public class LoginRequest {
    
    @Schema(description = "用户名", example = "admin")
    private String username;
    
    @Schema(description = "密码", example = "password123")
    private String password;
    
    // Constructors
    public LoginRequest() {}
    
    public LoginRequest(String username, String password) {
        this.username = username;
        this.password = password;
    }
    
    // Getters and Setters
    public String getUsername() {
        return username;
    }
    
    public void setUsername(String username) {
        this.username = username;
    }
    
    public String getPassword() {
        return password;
    }
    
    public void setPassword(String password) {
        this.password = password;
    }
}