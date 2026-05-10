package com.orderx.user.controller;

import com.orderx.common.response.ResponseResult;
import com.orderx.user.dto.ChangePasswordDTO;
import com.orderx.user.dto.UserRegisterDTO;
import com.orderx.user.dto.UserLoginDTO;
import com.orderx.user.dto.UserUpdateDTO;
import com.orderx.user.service.UserService;
import com.orderx.user.vo.UserVO;
import com.orderx.user.vo.LoginResponseVO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

@Tag(name = "用户管理", description = "用户注册、登录、信息管理相关接口")
@RestController
@RequestMapping("/api/user")
public class UserController {

    @Autowired
    private UserService userService;

    @Operation(summary = "用户注册", description = "注册新用户账号")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "注册成功"),
        @ApiResponse(responseCode = "500", description = "服务器内部错误")
    })
    @PostMapping("/register")
    public ResponseResult<UserVO> register(
            @Parameter(description = "用户注册信息", required = true) @Validated @RequestBody UserRegisterDTO userRegisterDTO) {
        UserVO userVO = userService.register(userRegisterDTO);
        return ResponseResult.success(userVO);
    }

    @Operation(summary = "用户登录", description = "使用用户名密码登录，返回Token和用户信息")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "登录成功"),
        @ApiResponse(responseCode = "500", description = "用户名或密码错误")
    })
    @PostMapping("/login")
    public ResponseResult<LoginResponseVO> login(
            @Parameter(description = "登录信息", required = true) @Validated @RequestBody UserLoginDTO userLoginDTO) {
        LoginResponseVO loginResponseVO = userService.login(userLoginDTO);
        return ResponseResult.success(loginResponseVO);
    }

    @Operation(summary = "根据ID获取用户信息", description = "通过用户ID获取用户详细信息")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "获取成功"),
        @ApiResponse(responseCode = "500", description = "用户不存在")
    })
    @GetMapping("/get/{id}")
    public ResponseResult<UserVO> getUserById(
            @Parameter(description = "用户ID", required = true) @PathVariable("id") Long id) {
        UserVO userVO = userService.getUserById(id);
        return ResponseResult.success(userVO);
    }

    @Operation(summary = "根据用户名获取用户信息", description = "通过用户名获取用户详细信息")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "获取成功"),
        @ApiResponse(responseCode = "500", description = "用户不存在")
    })
    @GetMapping("/getByUsername")
    public ResponseResult<UserVO> getUserByUsername(
            @Parameter(description = "用户名", required = true) @RequestParam("username") String username) {
        UserVO userVO = userService.getUserByUsername(username);
        return ResponseResult.success(userVO);
    }

    @Operation(summary = "更新用户信息", description = "更新用户个人信息（昵称、邮箱、头像等）")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "更新成功"),
        @ApiResponse(responseCode = "500", description = "更新失败")
    })
    @PutMapping("/update/{id}")
    public ResponseResult<UserVO> updateUser(
            @Parameter(description = "用户ID", required = true) @PathVariable("id") Long id,
            @Parameter(description = "用户更新信息", required = true) @Validated @RequestBody UserUpdateDTO userUpdateDTO) {
        UserVO userVO = userService.updateUser(id, userUpdateDTO);
        return ResponseResult.success(userVO);
    }

    @Operation(summary = "修改密码", description = "修改用户登录密码，需要旧密码验证")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "密码修改成功"),
        @ApiResponse(responseCode = "500", description = "原密码不正确或用户不存在")
    })
    @PostMapping("/changePassword/{id}")
    public ResponseResult<Boolean> changePassword(
            @Parameter(description = "用户ID", required = true) @PathVariable("id") Long id,
            @Parameter(description = "密码修改信息", required = true) @Validated @RequestBody ChangePasswordDTO changePasswordDTO) {
        boolean result = userService.changePassword(id, changePasswordDTO.getOldPassword(), changePasswordDTO.getNewPassword());
        return ResponseResult.success(result);
    }

    @Operation(summary = "注销用户", description = "删除用户账号")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "注销成功"),
        @ApiResponse(responseCode = "500", description = "注销失败")
    })
    @DeleteMapping("/delete/{id}")
    public ResponseResult<Boolean> deleteUser(
            @Parameter(description = "用户ID", required = true) @PathVariable("id") Long id) {
        boolean result = userService.deleteUser(id);
        return ResponseResult.success(result);
    }
}