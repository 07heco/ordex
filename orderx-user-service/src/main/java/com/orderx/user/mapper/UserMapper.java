package com.orderx.user.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.orderx.user.entity.User;

public interface UserMapper extends BaseMapper<User> {
    User selectByUsername(String username);
    User selectByPhone(String phone);
}