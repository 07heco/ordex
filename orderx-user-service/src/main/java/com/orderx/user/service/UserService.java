package com.orderx.user.service;

import com.orderx.user.dto.UserRegisterDTO;
import com.orderx.user.dto.UserLoginDTO;
import com.orderx.user.dto.UserUpdateDTO;
import com.orderx.user.vo.UserVO;
import com.orderx.user.vo.LoginResponseVO;

public interface UserService {
    /**
     * 用户注册
     */
    UserVO register(UserRegisterDTO userRegisterDTO);

    /**
     * 用户登录
     */
    LoginResponseVO login(UserLoginDTO userLoginDTO);

    /**
     * 根据ID获取用户信息
     */
    UserVO getUserById(Long id);

    /**
     * 根据用户名获取用户信息
     */
    UserVO getUserByUsername(String username);

    /**
     * 更新用户信息
     */
    UserVO updateUser(Long id, UserUpdateDTO userUpdateDTO);

    /**
     * 注销用户
     */
    boolean deleteUser(Long id);

    /**
     * 修改密码
     */
    boolean changePassword(Long id, String oldPassword, String newPassword);

    /**
     * 更新用户积分
     */
    boolean updatePoints(Long userId, Integer points);

    /**
     * 获取用户积分
     */
    Integer getPoints(Long userId);
}
