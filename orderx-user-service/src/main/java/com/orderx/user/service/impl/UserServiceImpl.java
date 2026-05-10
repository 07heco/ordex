package com.orderx.user.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.orderx.common.errorcode.ErrorCode;
import com.orderx.common.exception.BusinessException;
import com.orderx.user.dto.UserRegisterDTO;
import com.orderx.user.dto.UserLoginDTO;
import com.orderx.user.dto.UserUpdateDTO;
import com.orderx.user.entity.User;
import com.orderx.user.mapper.UserMapper;
import com.orderx.user.service.UserService;
import com.orderx.user.vo.UserVO;
import com.orderx.user.vo.LoginResponseVO;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Objects;

@Slf4j
@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserMapper userMapper;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public UserVO register(UserRegisterDTO userRegisterDTO) {
        // 检查用户名是否已存在
        User existingUser = userMapper.selectByUsername(userRegisterDTO.getUsername());
        if (existingUser != null) {
            throw new BusinessException(ErrorCode.USERNAME_EXIST.getCode(), ErrorCode.USERNAME_EXIST.getMessage());
        }

        // 检查手机号是否已存在
        existingUser = userMapper.selectByPhone(userRegisterDTO.getPhone());
        if (existingUser != null) {
            throw new BusinessException(ErrorCode.PHONE_EXIST.getCode(), ErrorCode.PHONE_EXIST.getMessage());
        }

        // 创建新用户
        User user = new User();
        BeanUtils.copyProperties(userRegisterDTO, user);
        // 加密密码
        user.setPassword(passwordEncoder.encode(userRegisterDTO.getPassword()));
        // 设置默认状态
        user.setStatus(1);
        // 初始化积分
        user.setPoints(0);

        // 保存用户
        userMapper.insert(user);

        // 转换为VO返回
        return convertToUserVO(user);
    }

    @Override
    public LoginResponseVO login(UserLoginDTO userLoginDTO) {
        // 根据用户名查询用户
        User user = userMapper.selectByUsername(userLoginDTO.getUsername());
        if (user == null) {
            throw new BusinessException(ErrorCode.USER_NOT_FOUND.getCode(), ErrorCode.USER_NOT_FOUND.getMessage());
        }

        // 验证密码
        if (!passwordEncoder.matches(userLoginDTO.getPassword(), user.getPassword())) {
            throw new BusinessException(ErrorCode.PASSWORD_ERROR.getCode(), ErrorCode.PASSWORD_ERROR.getMessage());
        }

        // 检查用户状态
        if (user.getStatus() != 1) {
            throw new BusinessException(ErrorCode.USER_STATUS_ERROR.getCode(), ErrorCode.USER_STATUS_ERROR.getMessage());
        }

        // 生成JWT token
        String token = "mock_token_" + user.getId();

        // 构建登录响应
        LoginResponseVO responseVO = new LoginResponseVO();
        responseVO.setUser(convertToUserVO(user));
        responseVO.setToken(token);

        return responseVO;
    }

    @Override
    public UserVO getUserById(Long id) {
        User user = userMapper.selectById(id);
        if (user == null) {
            throw new BusinessException(ErrorCode.USER_NOT_FOUND.getCode(), ErrorCode.USER_NOT_FOUND.getMessage());
        }
        return convertToUserVO(user);
    }

    @Override
    public UserVO getUserByUsername(String username) {
        User user = userMapper.selectByUsername(username);
        if (user == null) {
            throw new BusinessException(ErrorCode.USER_NOT_FOUND.getCode(), ErrorCode.USER_NOT_FOUND.getMessage());
        }
        return convertToUserVO(user);
    }

    @Override
    public UserVO updateUser(Long id, UserUpdateDTO userUpdateDTO) {
        User user = userMapper.selectById(id);
        if (user == null) {
            throw new BusinessException(ErrorCode.USER_NOT_FOUND.getCode(), ErrorCode.USER_NOT_FOUND.getMessage());
        }

        // 更新用户信息
        if (userUpdateDTO.getPassword() != null) {
            user.setPassword(passwordEncoder.encode(userUpdateDTO.getPassword()));
        }
        if (userUpdateDTO.getPhone() != null) {
            // 检查手机号是否已被其他用户使用
            User existingUser = userMapper.selectByPhone(userUpdateDTO.getPhone());
            if (existingUser != null && !Objects.equals(existingUser.getId(), id)) {
                throw new BusinessException(ErrorCode.PHONE_EXIST.getCode(), ErrorCode.PHONE_EXIST.getMessage());
            }
            user.setPhone(userUpdateDTO.getPhone());
        }
        if (userUpdateDTO.getEmail() != null) {
            user.setEmail(userUpdateDTO.getEmail());
        }
        if (userUpdateDTO.getAvatar() != null) {
            user.setAvatar(userUpdateDTO.getAvatar());
        }

        // 保存更新
        userMapper.updateById(user);

        return convertToUserVO(user);
    }

    @Override
    public boolean deleteUser(Long id) {
        User user = userMapper.selectById(id);
        if (user == null) {
            throw new BusinessException(ErrorCode.USER_NOT_FOUND.getCode(), ErrorCode.USER_NOT_FOUND.getMessage());
        }

        int result = userMapper.deleteById(id);
        return result > 0;
    }

    @Override
    public boolean changePassword(Long id, String oldPassword, String newPassword) {
        User user = userMapper.selectById(id);
        if (user == null) {
            throw new BusinessException(ErrorCode.USER_NOT_FOUND.getCode(), ErrorCode.USER_NOT_FOUND.getMessage());
        }

        if (!passwordEncoder.matches(oldPassword, user.getPassword())) {
            throw new BusinessException(ErrorCode.PASSWORD_ERROR.getCode(), "原密码不正确");
        }

        user.setPassword(passwordEncoder.encode(newPassword));
        int result = userMapper.updateById(user);
        return result > 0;
    }

    @Override
    public boolean updatePoints(Long userId, Integer points) {
        User user = userMapper.selectById(userId);
        if (user == null) {
            throw new BusinessException(ErrorCode.USER_NOT_FOUND.getCode(), ErrorCode.USER_NOT_FOUND.getMessage());
        }

        user.setPoints(user.getPoints() + points);
        int result = userMapper.updateById(user);
        return result > 0;
    }

    @Override
    public Integer getPoints(Long userId) {
        User user = userMapper.selectById(userId);
        if (user == null) {
            throw new BusinessException(ErrorCode.USER_NOT_FOUND.getCode(), ErrorCode.USER_NOT_FOUND.getMessage());
        }

        return user.getPoints();
    }

    /**
     * 将User实体转换为UserVO
     */
    private UserVO convertToUserVO(User user) {
        UserVO userVO = new UserVO();
        BeanUtils.copyProperties(user, userVO);
        return userVO;
    }
}