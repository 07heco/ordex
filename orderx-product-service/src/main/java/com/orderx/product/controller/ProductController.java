package com.orderx.product.controller;

import com.orderx.common.response.ResponseResult;
import com.orderx.product.dto.ProductCreateDTO;
import com.orderx.product.dto.ProductUpdateDTO;
import com.orderx.product.service.ProductService;
import com.orderx.product.vo.FlashSaleProductVO;
import com.orderx.product.vo.ProductVO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Tag(name = "商品管理", description = "商品CRUD、分类/品牌筛选、搜索及首页推荐接口")
@RestController
@RequestMapping("/api/product")
public class ProductController {

    @Autowired
    private ProductService productService;

    @Operation(summary = "创建商品", description = "创建新商品")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "创建成功"),
        @ApiResponse(responseCode = "500", description = "服务器错误")
    })
    @PostMapping("/create")
    public ResponseResult<ProductVO> createProduct(
            @Parameter(description = "商品创建信息", required = true) @RequestBody ProductCreateDTO productCreateDTO) {
        ProductVO productVO = productService.createProduct(productCreateDTO);
        return ResponseResult.success(productVO);
    }

    @Operation(summary = "更新商品", description = "更新商品信息")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "更新成功"),
        @ApiResponse(responseCode = "500", description = "更新失败")
    })
    @PutMapping("/update")
    public ResponseResult<ProductVO> updateProduct(
            @Parameter(description = "商品更新信息", required = true) @RequestBody ProductUpdateDTO productUpdateDTO) {
        ProductVO productVO = productService.updateProduct(productUpdateDTO);
        return ResponseResult.success(productVO);
    }

    @Operation(summary = "获取商品详情", description = "根据商品ID获取完整商品信息")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "查询成功"),
        @ApiResponse(responseCode = "500", description = "商品不存在")
    })
    @GetMapping("/get/{id}")
    public ResponseResult<ProductVO> getProductById(
            @Parameter(description = "商品ID", required = true) @PathVariable("id") Long id) {
        ProductVO productVO = productService.getProductById(id);
        return ResponseResult.success(productVO);
    }

    @Operation(summary = "获取商品列表", description = "分页获取商品列表")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "查询成功")
    })
    @GetMapping("/list")
    public ResponseResult<List<ProductVO>> getProducts(
            @Parameter(description = "页码", example = "1") @RequestParam(name = "page", defaultValue = "1") int page,
            @Parameter(description = "每页数量", example = "10") @RequestParam(name = "size", defaultValue = "10") int size) {
        List<ProductVO> productVOList = productService.getProducts(page, size);
        return ResponseResult.success(productVOList);
    }

    @Operation(summary = "删除商品", description = "根据商品ID删除商品")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "删除成功"),
        @ApiResponse(responseCode = "500", description = "删除失败")
    })
    @DeleteMapping("/delete/{id}")
    public ResponseResult<Boolean> deleteProduct(
            @Parameter(description = "商品ID", required = true) @PathVariable("id") Long id) {
        boolean result = productService.deleteProduct(id);
        return ResponseResult.success(result);
    }

    @Operation(summary = "根据分类获取商品", description = "按商品分类获取商品列表")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "查询成功")
    })
    @GetMapping("/category/{category}")
    public ResponseResult<List<ProductVO>> getProductsByCategory(
            @Parameter(description = "商品分类名称", required = true) @PathVariable("category") String category) {
        List<ProductVO> productVOList = productService.getProductsByCategory(category);
        return ResponseResult.success(productVOList);
    }

    @Operation(summary = "根据品牌获取商品", description = "按商品品牌获取商品列表")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "查询成功")
    })
    @GetMapping("/brand/{brand}")
    public ResponseResult<List<ProductVO>> getProductsByBrand(
            @Parameter(description = "品牌名称", required = true) @PathVariable("brand") String brand) {
        List<ProductVO> productVOList = productService.getProductsByBrand(brand);
        return ResponseResult.success(productVOList);
    }

    @Operation(summary = "搜索商品", description = "根据关键词搜索商品")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "搜索成功")
    })
    @GetMapping("/search")
    public ResponseResult<List<ProductVO>> searchProducts(
            @Parameter(description = "搜索关键词", required = true) @RequestParam(name = "keyword") String keyword) {
        List<ProductVO> productVOList = productService.searchProducts(keyword);
        return ResponseResult.success(productVOList);
    }

    @Operation(summary = "获取热搜爆款商品", description = "获取首页热搜爆款商品列表")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "查询成功")
    })
    @GetMapping("/hot")
    public ResponseResult<List<ProductVO>> getHotProducts() {
        List<ProductVO> productVOList = productService.getHotProducts();
        return ResponseResult.success(productVOList);
    }

    @Operation(summary = "获取新品首发商品", description = "获取首页新品首发商品列表")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "查询成功")
    })
    @GetMapping("/new")
    public ResponseResult<List<ProductVO>> getNewProducts() {
        List<ProductVO> productVOList = productService.getNewProducts();
        return ResponseResult.success(productVOList);
    }

    @Operation(summary = "获取限时秒杀商品", description = "获取限时秒杀商品列表(含秒杀价和倒计时)")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "查询成功")
    })
    @GetMapping("/flash-sale")
    public ResponseResult<List<FlashSaleProductVO>> getFlashSaleProducts() {
        List<FlashSaleProductVO> flashSaleProductList = productService.getFlashSaleProducts();
        return ResponseResult.success(flashSaleProductList);
    }

    @Operation(summary = "获取所有分类", description = "获取数据库中所有商品的分类列表")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "查询成功")
    })
    @GetMapping("/categories")
    public ResponseResult<List<String>> getCategories() {
        return ResponseResult.success(productService.getCategories());
    }

    @Operation(summary = "获取所有品牌", description = "获取数据库中所有商品的品牌列表")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "查询成功")
    })
    @GetMapping("/brands")
    public ResponseResult<List<String>> getBrands() {
        return ResponseResult.success(productService.getBrands());
    }
}
