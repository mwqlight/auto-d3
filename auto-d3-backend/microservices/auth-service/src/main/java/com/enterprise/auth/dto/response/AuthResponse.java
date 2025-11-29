package com.enterprise.auth.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;

/**
 * 认证响应DTO
 */
@Schema(description = "认证响应")
public class AuthResponse {
    
    @Schema(description = "访问令牌")
    private String accessToken;
    
    @Schema(description = "令牌类型")
    private String tokenType = "Bearer";
    
    // Constructors
    public AuthResponse() {}
    
    public AuthResponse(String accessToken) {
        this.accessToken = accessToken;
    }
    
    // Getters and Setters
    public String getAccessToken() {
        return accessToken;
    }
    
    public void setAccessToken(String accessToken) {
        this.accessToken = accessToken;
    }
    
    public String getTokenType() {
        return tokenType;
    }
    
    public void setTokenType(String tokenType) {
        this.tokenType = tokenType;
    }
}