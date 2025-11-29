package com.enterprise.user.controller;

import com.enterprise.core.common.util.ResponseUtil;
import com.enterprise.core.common.util.ResponseEntity;
import com.enterprise.user.dto.request.CreateUserRequest;
import com.enterprise.user.dto.response.UserResponse;
import com.enterprise.user.service.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 用户控制器
 */
@RestController
@RequestMapping("/api/v1/users")
public class UserController {
    
    @Autowired
    private UserService userService;
    
    /**
     * 创建用户
     */
    @PostMapping
    public ResponseEntity<?> createUser(@Valid @RequestBody CreateUserRequest request) {
        try {
            UserResponse response = userService.createUser(request);
            return ResponseUtil.success(response);
        } catch (Exception e) {
            return ResponseUtil.businessError(e.getMessage());
        }
    }
    
    /**
     * 根据ID获取用户
     */
    @GetMapping("/{id}")
    public ResponseEntity<?> getUserById(@PathVariable Long id) {
        try {
            UserResponse response = userService.getUserById(id);
            return ResponseUtil.success(response);
        } catch (Exception e) {
            return ResponseUtil.businessError(e.getMessage());
        }
    }
    
    /**
     * 获取所有用户
     */
    @GetMapping
    public ResponseEntity<?> getAllUsers() {
        try {
            List<UserResponse> response = userService.getAllUsers();
            return ResponseUtil.success(response);
        } catch (Exception e) {
            return ResponseUtil.businessError(e.getMessage());
        }
    }
    
    /**
     * 根据用户名获取用户
     */
    @GetMapping("/username/{username}")
    public ResponseEntity<?> getUserByUsername(@PathVariable String username) {
        try {
            UserResponse response = userService.getUserByUsername(username);
            return ResponseUtil.success(response);
        } catch (Exception e) {
            return ResponseUtil.businessError(e.getMessage());
        }
    }
}