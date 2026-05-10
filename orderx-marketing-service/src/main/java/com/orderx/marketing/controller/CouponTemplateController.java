package com.orderx.marketing.controller;

import com.orderx.common.response.ResponseResult;
import com.orderx.marketing.dto.CouponTemplateCreateDTO;
import com.orderx.marketing.dto.CouponTemplateUpdateDTO;
import com.orderx.marketing.service.CouponTemplateService;
import com.orderx.marketing.vo.CouponTemplateVO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Tag(name = "优惠券模板管理", description = "优惠券模板创建、查询、状态管理接口")
@RestController
@RequestMapping("/api/coupon-templates")
public class CouponTemplateController {
    @Autowired
    private CouponTemplateService couponTemplateService;

    @Operation(summary = "创建优惠券模板", description = "创建新的优惠券模板(需配置面值/门槛/总量等)")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "创建成功"),
        @ApiResponse(responseCode = "500", description = "创建失败")
    })
    @PostMapping
    public ResponseResult<CouponTemplateVO> createCouponTemplate(
            @Parameter(description = "模板创建信息", required = true) @RequestBody CouponTemplateCreateDTO createDTO) {
        return ResponseResult.success(couponTemplateService.createCouponTemplate(createDTO));
    }

    @Operation(summary = "更新优惠券模板", description = "更新模板信息(总量/时间/状态等)")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "更新成功"),
        @ApiResponse(responseCode = "500", description = "更新失败")
    })
    @PutMapping
    public ResponseResult<CouponTemplateVO> updateCouponTemplate(
            @Parameter(description = "模板更新信息", required = true) @RequestBody CouponTemplateUpdateDTO updateDTO) {
        return ResponseResult.success(couponTemplateService.updateCouponTemplate(updateDTO));
    }

    @Operation(summary = "根据ID获取模板", description = "根据模板ID获取详情")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "查询成功"),
        @ApiResponse(responseCode = "500", description = "模板不存在")
    })
    @GetMapping("/{id}")
    public ResponseResult<CouponTemplateVO> getCouponTemplateById(
            @Parameter(description = "模板ID", required = true) @PathVariable("id") Long id) {
        return ResponseResult.success(couponTemplateService.getCouponTemplateById(id));
    }

    @Operation(summary = "根据状态获取模板列表", description = "获取指定状态(ACTIVE/INACTIVE)的模板列表")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "查询成功")
    })
    @GetMapping("/status/{status}")
    public ResponseResult<List<CouponTemplateVO>> getCouponTemplatesByStatus(
            @Parameter(description = "模板状态(ACTIVE/INACTIVE)", required = true) @PathVariable("status") String status) {
        return ResponseResult.success(couponTemplateService.getCouponTemplatesByStatus(status));
    }

    @Operation(summary = "删除模板", description = "删除优惠券模板")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "删除成功"),
        @ApiResponse(responseCode = "500", description = "删除失败")
    })
    @DeleteMapping("/{id}")
    public ResponseResult<Boolean> deleteCouponTemplate(
            @Parameter(description = "模板ID", required = true) @PathVariable("id") Long id) {
        return ResponseResult.success(couponTemplateService.deleteCouponTemplate(id));
    }
}