package com.orderx.user.service;

import com.orderx.common.errorcode.ErrorCode;
import com.orderx.common.exception.BusinessException;
import com.orderx.user.dto.UserRegisterDTO;
import com.orderx.user.dto.UserLoginDTO;
import com.orderx.user.dto.UserUpdateDTO;
import com.orderx.user.entity.User;
import com.orderx.user.mapper.UserMapper;
import com.orderx.user.service.impl.UserServiceImpl;
import com.orderx.user.vo.UserVO;
import com.orderx.user.vo.LoginResponseVO;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.security.crypto.password.PasswordEncoder;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

public class UserServiceTest {

    @Mock
    private UserMapper userMapper;

    @Mock
    private PasswordEncoder passwordEncoder;

    @InjectMocks
    private UserServiceImpl userService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void testRegister_Success() {
        UserRegisterDTO registerDTO = new UserRegisterDTO();
        registerDTO.setUsername("testuser");
        registerDTO.setPassword("password123");
        registerDTO.setPhone("13800138000");
        registerDTO.setEmail("test@example.com");

        when(userMapper.selectByUsername("testuser")).thenReturn(null);
        when(userMapper.selectByPhone("13800138000")).thenReturn(null);
        when(passwordEncoder.encode("password123")).thenReturn("encodedPassword");

        User user = new User();
        user.setId(1L);
        user.setUsername("testuser");
        user.setPassword("encodedPassword");
        user.setPhone("13800138000");
        user.setEmail("test@example.com");
        user.setStatus(1);

        when(userMapper.insert(any(User.class))).thenReturn(1);

        UserVO result = userService.register(registerDTO);

        assertNotNull(result);
        assertEquals("testuser", result.getUsername());
        verify(userMapper, times(1)).insert(any(User.class));
    }

    @Test
    void testRegister_UsernameExist() {
        UserRegisterDTO registerDTO = new UserRegisterDTO();
        registerDTO.setUsername("testuser");

        User existingUser = new User();
        existingUser.setId(1L);
        existingUser.setUsername("testuser");

        when(userMapper.selectByUsername("testuser")).thenReturn(existingUser);

        BusinessException exception = assertThrows(BusinessException.class, () -> {
            userService.register(registerDTO);
        });

        assertEquals(ErrorCode.USERNAME_EXIST.getCode(), exception.getCode());
    }

    @Test
    void testLogin_Success() {
        UserLoginDTO loginDTO = new UserLoginDTO();
        loginDTO.setUsername("testuser");
        loginDTO.setPassword("password123");

        User user = new User();
        user.setId(1L);
        user.setUsername("testuser");
        user.setPassword("encodedPassword");
        user.setStatus(1);

        when(userMapper.selectByUsername("testuser")).thenReturn(user);
        when(passwordEncoder.matches("password123", "encodedPassword")).thenReturn(true);

        LoginResponseVO result = userService.login(loginDTO);

        assertNotNull(result);
        assertNotNull(result.getUser());
        assertNotNull(result.getToken());
        assertEquals("testuser", result.getUser().getUsername());
    }

    @Test
    void testLogin_UserNotFound() {
        UserLoginDTO loginDTO = new UserLoginDTO();
        loginDTO.setUsername("testuser");

        when(userMapper.selectByUsername("testuser")).thenReturn(null);

        BusinessException exception = assertThrows(BusinessException.class, () -> {
            userService.login(loginDTO);
        });

        assertEquals(ErrorCode.USER_NOT_FOUND.getCode(), exception.getCode());
    }

    @Test
    void testLogin_WrongPassword() {
        UserLoginDTO loginDTO = new UserLoginDTO();
        loginDTO.setUsername("testuser");
        loginDTO.setPassword("wrongpassword");

        User user = new User();
        user.setId(1L);
        user.setUsername("testuser");
        user.setPassword("encodedPassword");

        when(userMapper.selectByUsername("testuser")).thenReturn(user);
        when(passwordEncoder.matches("wrongpassword", "encodedPassword")).thenReturn(false);

        BusinessException exception = assertThrows(BusinessException.class, () -> {
            userService.login(loginDTO);
        });

        assertEquals(ErrorCode.PASSWORD_ERROR.getCode(), exception.getCode());
    }

    @Test
    void testGetUserById_Success() {
        User user = new User();
        user.setId(1L);
        user.setUsername("testuser");

        when(userMapper.selectById(1L)).thenReturn(user);

        UserVO result = userService.getUserById(1L);

        assertNotNull(result);
        assertEquals(1L, result.getId());
        assertEquals("testuser", result.getUsername());
    }

    @Test
    void testGetUserById_UserNotFound() {
        when(userMapper.selectById(1L)).thenReturn(null);

        BusinessException exception = assertThrows(BusinessException.class, () -> {
            userService.getUserById(1L);
        });

        assertEquals(ErrorCode.USER_NOT_FOUND.getCode(), exception.getCode());
    }

    @Test
    void testUpdateUser_Success() {
        UserUpdateDTO updateDTO = new UserUpdateDTO();
        updateDTO.setPhone("13900139000");

        User user = new User();
        user.setId(1L);
        user.setUsername("testuser");
        user.setPhone("13800138000");

        when(userMapper.selectById(1L)).thenReturn(user);
        when(userMapper.selectByPhone("13900139000")).thenReturn(null);
        when(userMapper.updateById(any(User.class))).thenReturn(1);

        UserVO result = userService.updateUser(1L, updateDTO);

        assertNotNull(result);
        assertEquals("13900139000", result.getPhone());
        verify(userMapper, times(1)).updateById(any(User.class));
    }

    @Test
    void testDeleteUser_Success() {
        User user = new User();
        user.setId(1L);

        when(userMapper.selectById(1L)).thenReturn(user);
        when(userMapper.deleteById(1L)).thenReturn(1);

        boolean result = userService.deleteUser(1L);

        assertTrue(result);
        verify(userMapper, times(1)).deleteById(1L);
    }

    @Test
    void testDeleteUser_UserNotFound() {
        when(userMapper.selectById(1L)).thenReturn(null);

        BusinessException exception = assertThrows(BusinessException.class, () -> {
            userService.deleteUser(1L);
        });

        assertEquals(ErrorCode.USER_NOT_FOUND.getCode(), exception.getCode());
    }
}