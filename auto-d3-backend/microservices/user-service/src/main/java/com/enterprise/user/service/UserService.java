package com.enterprise.user.service;

import com.enterprise.user.dto.request.CreateUserRequest;
import com.enterprise.user.dto.response.UserResponse;

import java.util.List;

/**
 * 用户服务接口
 */
public interface UserService {
    
    /**
     * 创建用户
     */
    UserResponse createUser(CreateUserRequest request);
    
    /**
     * 根据ID获取用户
     */
    UserResponse getUserById(Long id);
    
    /**
     * 获取所有用户
     */
    List<UserResponse> getAllUsers();
    
    /**
     * 根据用户名获取用户
     */
    UserResponse getUserByUsername(String username);
}