package com.orderx.marketing.controller;

import com.orderx.common.response.ResponseResult;
import com.orderx.marketing.dto.CouponCreateDTO;
import com.orderx.marketing.dto.CouponUpdateDTO;
import com.orderx.marketing.service.CouponService;
import com.orderx.marketing.vo.CouponVO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Tag(name = "优惠券管理", description = "优惠券领取、查询、使用相关接口")
@RestController
@RequestMapping("/api/coupons")
public class CouponController {
    @Autowired
    private CouponService couponService;

    @Operation(summary = "创建优惠券", description = "创建一张新的用户优惠券(发放)")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "创建成功"),
        @ApiResponse(responseCode = "500", description = "创建失败")
    })
    @PostMapping
    public ResponseResult<CouponVO> createCoupon(
            @Parameter(description = "优惠券创建信息", required = true) @RequestBody CouponCreateDTO createDTO) {
        return ResponseResult.success(couponService.createCoupon(createDTO));
    }

    @Operation(summary = "更新优惠券", description = "更新优惠券状态(使用/过期等)")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "更新成功"),
        @ApiResponse(responseCode = "500", description = "更新失败")
    })
    @PutMapping
    public ResponseResult<CouponVO> updateCoupon(
            @Parameter(description = "优惠券更新信息", required = true) @RequestBody CouponUpdateDTO updateDTO) {
        return ResponseResult.success(couponService.updateCoupon(updateDTO));
    }

    @Operation(summary = "根据ID获取优惠券", description = "根据优惠券记录ID获取详情")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "查询成功"),
        @ApiResponse(responseCode = "500", description = "优惠券不存在")
    })
    @GetMapping("/{id}")
    public ResponseResult<CouponVO> getCouponById(
            @Parameter(description = "优惠券ID", required = true) @PathVariable("id") Long id) {
        return ResponseResult.success(couponService.getCouponById(id));
    }

    @Operation(summary = "根据用户ID获取优惠券列表", description = "获取某用户的所有优惠券")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "查询成功")
    })
    @GetMapping("/user/{userId}")
    public ResponseResult<List<CouponVO>> getCouponsByUserId(
            @Parameter(description = "用户ID", required = true) @PathVariable("userId") Long userId) {
        return ResponseResult.success(couponService.getCouponsByUserId(userId));
    }

    @Operation(summary = "根据状态获取优惠券", description = "根据优惠券状态(UNUSED/USED/EXPIRED)查询")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "查询成功")
    })
    @GetMapping("/status/{status}")
    public ResponseResult<List<CouponVO>> getCouponsByStatus(
            @Parameter(description = "优惠券状态", required = true) @PathVariable("status") String status) {
        return ResponseResult.success(couponService.getCouponsByStatus(status));
    }

    @Operation(summary = "领取优惠券", description = "用户从模板领取一张优惠券")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "领取成功"),
        @ApiResponse(responseCode = "500", description = "领取失败(已领完或模板无效)")
    })
    @PostMapping("/receive")
    public ResponseResult<CouponVO> receiveCoupon(
            @Parameter(description = "用户ID", required = true) @RequestParam Long userId,
            @Parameter(description = "优惠券模板ID", required = true) @RequestParam Long templateId) {
        return ResponseResult.success(couponService.receiveCoupon(userId, templateId));
    }

    @Operation(summary = "删除优惠券", description = "删除优惠券记录")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "删除成功"),
        @ApiResponse(responseCode = "500", description = "删除失败")
    })
    @DeleteMapping("/{id}")
    public ResponseResult<Boolean> deleteCoupon(
            @Parameter(description = "优惠券ID", required = true) @PathVariable("id") Long id) {
        return ResponseResult.success(couponService.deleteCoupon(id));
    }
}