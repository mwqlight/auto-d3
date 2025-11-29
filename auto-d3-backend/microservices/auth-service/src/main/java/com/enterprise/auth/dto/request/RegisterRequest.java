package com.enterprise.auth.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;

/**
 * 注册请求DTO
 */
@Schema(description = "注册请求")
public class RegisterRequest {
    
    @Schema(description = "用户名", example = "newuser")
    private String username;
    
    @Schema(description = "邮箱", example = "newuser@example.com")
    private String email;
    
    @Schema(description = "密码", example = "password123")
    private String password;
    
    // Constructors
    public RegisterRequest() {}
    
    public RegisterRequest(String username, String email, String password) {
        this.username = username;
        this.email = email;
        this.password = password;
    }
    
    // Getters and Setters
    public String getUsername() {
        return username;
    }
    
    public void setUsername(String username) {
        this.username = username;
    }
    
    public String getEmail() {
        return email;
    }
    
    public void setEmail(String email) {
        this.email = email;
    }
    
    public String getPassword() {
        return password;
    }
    
    public void setPassword(String password) {
        this.password = password;
    }
}