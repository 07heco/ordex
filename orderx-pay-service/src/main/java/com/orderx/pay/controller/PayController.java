package com.orderx.pay.controller;

import com.orderx.common.response.ResponseResult;
import com.orderx.pay.dto.PayCreateDTO;
import com.orderx.pay.dto.PayUpdateDTO;
import com.orderx.pay.service.PayService;
import com.orderx.pay.vo.PayVO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.*;

import javax.annotation.Resource;
import java.util.List;

@Tag(name = "支付管理", description = "支付创建、查询及状态更新相关接口")
@RestController
@RequestMapping("/api/pay")
public class PayController {

    @Resource
    private PayService payService;

    @Operation(summary = "创建支付", description = "创建新的支付记录")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "创建成功"),
        @ApiResponse(responseCode = "500", description = "创建失败")
    })
    @PostMapping("/create")
    public ResponseResult<PayVO> createPay(
            @Parameter(description = "支付创建信息", required = true) @RequestBody PayCreateDTO payCreateDTO) {
        PayVO payVO = payService.createPay(payCreateDTO);
        return ResponseResult.success(payVO);
    }

    @Operation(summary = "更新支付", description = "更新支付状态和交易ID")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "更新成功"),
        @ApiResponse(responseCode = "500", description = "更新失败")
    })
    @PutMapping("/update")
    public ResponseResult<PayVO> updatePay(
            @Parameter(description = "支付更新信息", required = true) @RequestBody PayUpdateDTO payUpdateDTO) {
        PayVO payVO = payService.updatePay(payUpdateDTO);
        return ResponseResult.success(payVO);
    }

    @Operation(summary = "根据ID获取支付", description = "根据支付记录ID获取支付详情")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "查询成功"),
        @ApiResponse(responseCode = "500", description = "支付记录不存在")
    })
    @GetMapping("/id/{id}")
    public ResponseResult<PayVO> getPayById(
            @Parameter(description = "支付记录ID", required = true) @PathVariable("id") Long id) {
        PayVO payVO = payService.getPayById(id);
        return ResponseResult.success(payVO);
    }

    @Operation(summary = "根据订单ID获取支付", description = "根据订单ID获取支付详情")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "查询成功"),
        @ApiResponse(responseCode = "500", description = "支付记录不存在")
    })
    @GetMapping("/order/{orderId}")
    public ResponseResult<PayVO> getPayByOrderId(
            @Parameter(description = "订单ID", required = true) @PathVariable("orderId") Long orderId) {
        PayVO payVO = payService.getPayByOrderId(orderId);
        return ResponseResult.success(payVO);
    }

    @Operation(summary = "根据用户ID获取支付列表", description = "根据用户ID获取所有支付记录")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "查询成功")
    })
    @GetMapping("/user/{userId}")
    public ResponseResult<List<PayVO>> getPaysByUserId(
            @Parameter(description = "用户ID", required = true) @PathVariable("userId") Long userId) {
        List<PayVO> payVOs = payService.getPaysByUserId(userId);
        return ResponseResult.success(payVOs);
    }
}
