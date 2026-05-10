package com.orderx.order.controller;

import com.orderx.order.dto.OrderCreateDTO;
import com.orderx.order.dto.OrderUpdateDTO;
import com.orderx.order.vo.OrderVO;
import com.orderx.order.service.OrderService;
import com.orderx.common.response.ResponseResult;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

@Tag(name = "订单管理", description = "订单创建、查询、支付、取消相关接口")
@RestController
@RequestMapping("/api/order")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @Operation(summary = "创建订单", description = "创建新订单(含商品明细)")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "创建成功"),
        @ApiResponse(responseCode = "500", description = "创建失败")
    })
    @PostMapping("/create")
    public ResponseResult<OrderVO> createOrder(
            @Parameter(description = "订单创建信息", required = true) @Valid @RequestBody OrderCreateDTO orderCreateDTO) {
        OrderVO orderVO = orderService.createOrder(orderCreateDTO);
        return ResponseResult.success(orderVO);
    }

    @Operation(summary = "更新订单", description = "更新订单信息(收货地址、状态等)")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "更新成功"),
        @ApiResponse(responseCode = "500", description = "更新失败")
    })
    @PutMapping("/update")
    public ResponseResult<OrderVO> updateOrder(
            @Parameter(description = "订单更新信息", required = true) @Valid @RequestBody OrderUpdateDTO orderUpdateDTO) {
        OrderVO orderVO = orderService.updateOrder(orderUpdateDTO);
        return ResponseResult.success(orderVO);
    }

    @Operation(summary = "获取订单详情", description = "根据订单ID获取订单完整信息")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "查询成功"),
        @ApiResponse(responseCode = "500", description = "订单不存在")
    })
    @GetMapping("/get/{id}")
    public ResponseResult<OrderVO> getOrderById(
            @Parameter(description = "订单ID", required = true) @PathVariable("id") Long id) {
        OrderVO orderVO = orderService.getOrderById(id);
        return ResponseResult.success(orderVO);
    }

    @Operation(summary = "获取用户订单列表", description = "根据用户ID获取所有订单")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "查询成功")
    })
    @GetMapping("/list/{userId}")
    public ResponseResult<List<OrderVO>> getOrderListByUserId(
            @Parameter(description = "用户ID", required = true) @PathVariable("userId") Long userId) {
        List<OrderVO> orderVOList = orderService.getOrderListByUserId(userId);
        return ResponseResult.success(orderVOList);
    }

    @Operation(summary = "取消订单", description = "取消指定订单(仅待支付状态可取消)")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "取消成功"),
        @ApiResponse(responseCode = "500", description = "取消失败")
    })
    @PostMapping("/cancel/{id}")
    public ResponseResult<OrderVO> cancelOrder(
            @Parameter(description = "订单ID", required = true) @PathVariable("id") Long id) {
        OrderVO orderVO = orderService.cancelOrder(id);
        return ResponseResult.success(orderVO);
    }

    @Operation(summary = "支付订单", description = "为指定订单执行支付操作")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "支付成功"),
        @ApiResponse(responseCode = "500", description = "支付失败")
    })
    @PostMapping("/pay/{id}")
    public ResponseResult<OrderVO> payOrder(
            @Parameter(description = "订单ID", required = true) @PathVariable("id") Long id,
            @Parameter(description = "支付方式(WECHAT/ALIPAY/BANK_CARD)", required = true, example = "WECHAT") @RequestParam("paymentMethod") String paymentMethod) {
        OrderVO orderVO = orderService.payOrder(id, paymentMethod);
        return ResponseResult.success(orderVO);
    }

}
