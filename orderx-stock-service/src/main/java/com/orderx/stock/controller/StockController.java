package com.orderx.stock.controller;

import com.orderx.common.response.ResponseResult;
import com.orderx.stock.dto.StockCreateDTO;
import com.orderx.stock.dto.StockLockDTO;
import com.orderx.stock.dto.StockReduceDTO;
import com.orderx.stock.dto.StockUnlockDTO;
import com.orderx.stock.dto.StockUpdateDTO;
import com.orderx.stock.service.StockService;
import com.orderx.stock.vo.StockVO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Tag(name = "库存管理", description = "库存查询、锁定、解锁、扣减相关接口")
@RestController
@RequestMapping("/api/stock")
@RequiredArgsConstructor
public class StockController {

    private final StockService stockService;

    @Operation(summary = "创建库存", description = "为指定商品创建库存记录")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "创建成功"),
        @ApiResponse(responseCode = "500", description = "创建失败")
    })
    @PostMapping("/create")
    public ResponseResult<StockVO> createStock(
            @Parameter(description = "库存创建信息", required = true) @RequestBody StockCreateDTO stockCreateDTO) {
        return ResponseResult.success(stockService.createStock(stockCreateDTO));
    }

    @Operation(summary = "更新库存", description = "更新商品库存总量")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "更新成功"),
        @ApiResponse(responseCode = "500", description = "更新失败")
    })
    @PutMapping("/update")
    public ResponseResult<StockVO> updateStock(
            @Parameter(description = "库存更新信息", required = true) @RequestBody StockUpdateDTO stockUpdateDTO) {
        return ResponseResult.success(stockService.updateStock(stockUpdateDTO));
    }

    @Operation(summary = "根据ID查询库存", description = "根据库存记录ID查询详情")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "查询成功"),
        @ApiResponse(responseCode = "500", description = "库存不存在")
    })
    @GetMapping("/id/{id}")
    public ResponseResult<StockVO> getStockById(
            @Parameter(description = "库存ID", required = true) @PathVariable("id") Long id) {
        return ResponseResult.success(stockService.getStockById(id));
    }

    @Operation(summary = "根据商品ID查询库存", description = "根据商品ID查询库存详情")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "查询成功"),
        @ApiResponse(responseCode = "500", description = "库存不存在")
    })
    @GetMapping("/product/{productId}")
    public ResponseResult<StockVO> getStockByProductId(
            @Parameter(description = "商品ID", required = true) @PathVariable("productId") Long productId) {
        return ResponseResult.success(stockService.getStockByProductId(productId));
    }

    @Operation(summary = "查询所有库存", description = "获取所有商品库存记录")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "查询成功")
    })
    @GetMapping("/list")
    public ResponseResult<List<StockVO>> listStocks() {
        return ResponseResult.success(stockService.listStocks());
    }

    @Operation(summary = "锁定库存", description = "下单时锁定商品库存(防止超卖)")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "锁定成功"),
        @ApiResponse(responseCode = "500", description = "库存不足或锁定失败")
    })
    @PostMapping("/lock")
    public ResponseResult<Boolean> lockStock(
            @Parameter(description = "库存锁定信息", required = true) @RequestBody StockLockDTO stockLockDTO) {
        return ResponseResult.success(stockService.lockStock(stockLockDTO));
    }

    @Operation(summary = "解锁库存", description = "订单取消/超时时释放已锁定库存")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "解锁成功"),
        @ApiResponse(responseCode = "500", description = "解锁失败")
    })
    @PostMapping("/unlock")
    public ResponseResult<Boolean> unlockStock(
            @Parameter(description = "库存解锁信息", required = true) @RequestBody StockUnlockDTO stockUnlockDTO) {
        return ResponseResult.success(stockService.unlockStock(stockUnlockDTO));
    }

    @Operation(summary = "减少库存", description = "支付成功后扣减实际库存")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "扣减成功"),
        @ApiResponse(responseCode = "500", description = "库存不足")
    })
    @PostMapping("/reduce")
    public ResponseResult<Boolean> reduceStock(
            @Parameter(description = "库存扣减信息", required = true) @RequestBody StockReduceDTO stockReduceDTO) {
        return ResponseResult.success(stockService.reduceStock(stockReduceDTO));
    }
}