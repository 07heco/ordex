package com.orderx.product.service;

import com.orderx.product.dto.ProductCreateDTO;
import com.orderx.product.dto.ProductUpdateDTO;
import com.orderx.product.vo.ProductVO;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.math.BigDecimal;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class ProductServiceTest {

    @Autowired
    private ProductService productService;

    @Test
    void testCreateProduct() {
        ProductCreateDTO productCreateDTO = new ProductCreateDTO();
        productCreateDTO.setProductName("测试商品");
        productCreateDTO.setDescription("测试商品描述");
        productCreateDTO.setPrice(new BigDecimal(999.99));
        productCreateDTO.setStock(100);
        productCreateDTO.setCategory("测试分类");
        productCreateDTO.setBrand("测试品牌");
        productCreateDTO.setImageUrl("https://example.com/test.jpg");
        productCreateDTO.setStatus(1);

        ProductVO productVO = productService.createProduct(productCreateDTO);
        assertNotNull(productVO);
        assertEquals("测试商品", productVO.getProductName());
        assertEquals(new BigDecimal(999.99), productVO.getPrice());
    }

    @Test
    void testUpdateProduct() {
        // 先创建一个商品
        ProductCreateDTO productCreateDTO = new ProductCreateDTO();
        productCreateDTO.setProductName("测试商品");
        productCreateDTO.setDescription("测试商品描述");
        productCreateDTO.setPrice(new BigDecimal(999.99));
        productCreateDTO.setStock(100);
        productCreateDTO.setCategory("测试分类");
        productCreateDTO.setBrand("测试品牌");
        productCreateDTO.setImageUrl("https://example.com/test.jpg");
        productCreateDTO.setStatus(1);

        ProductVO productVO = productService.createProduct(productCreateDTO);

        // 更新商品
        ProductUpdateDTO productUpdateDTO = new ProductUpdateDTO();
        productUpdateDTO.setId(productVO.getId());
        productUpdateDTO.setProductName("更新后的测试商品");
        productUpdateDTO.setDescription("更新后的测试商品描述");
        productUpdateDTO.setPrice(new BigDecimal(1999.99));
        productUpdateDTO.setStock(200);
        productUpdateDTO.setCategory("更新后的测试分类");
        productUpdateDTO.setBrand("更新后的测试品牌");
        productUpdateDTO.setImageUrl("https://example.com/updated.jpg");
        productUpdateDTO.setStatus(0);

        ProductVO updatedProductVO = productService.updateProduct(productUpdateDTO);
        assertNotNull(updatedProductVO);
        assertEquals("更新后的测试商品", updatedProductVO.getProductName());
        assertEquals(new BigDecimal(1999.99), updatedProductVO.getPrice());
        assertEquals(0, updatedProductVO.getStatus());
    }

    @Test
    void testGetProductById() {
        // 先创建一个商品
        ProductCreateDTO productCreateDTO = new ProductCreateDTO();
        productCreateDTO.setProductName("测试商品");
        productCreateDTO.setDescription("测试商品描述");
        productCreateDTO.setPrice(new BigDecimal(999.99));
        productCreateDTO.setStock(100);
        productCreateDTO.setCategory("测试分类");
        productCreateDTO.setBrand("测试品牌");
        productCreateDTO.setImageUrl("https://example.com/test.jpg");
        productCreateDTO.setStatus(1);

        ProductVO productVO = productService.createProduct(productCreateDTO);

        // 根据ID获取商品
        ProductVO retrievedProductVO = productService.getProductById(productVO.getId());
        assertNotNull(retrievedProductVO);
        assertEquals(productVO.getId(), retrievedProductVO.getId());
        assertEquals("测试商品", retrievedProductVO.getProductName());
    }

    @Test
    void testGetProducts() {
        List<ProductVO> productVOList = productService.getProducts(1, 10);
        assertNotNull(productVOList);
        assertTrue(productVOList.size() >= 0);
    }

    @Test
    void testDeleteProduct() {
        // 先创建一个商品
        ProductCreateDTO productCreateDTO = new ProductCreateDTO();
        productCreateDTO.setProductName("测试商品");
        productCreateDTO.setDescription("测试商品描述");
        productCreateDTO.setPrice(new BigDecimal(999.99));
        productCreateDTO.setStock(100);
        productCreateDTO.setCategory("测试分类");
        productCreateDTO.setBrand("测试品牌");
        productCreateDTO.setImageUrl("https://example.com/test.jpg");
        productCreateDTO.setStatus(1);

        ProductVO productVO = productService.createProduct(productCreateDTO);

        // 删除商品
        boolean result = productService.deleteProduct(productVO.getId());
        assertTrue(result);
    }

    @Test
    void testGetProductsByCategory() {
        // 先创建一个商品
        ProductCreateDTO productCreateDTO = new ProductCreateDTO();
        productCreateDTO.setProductName("测试商品");
        productCreateDTO.setDescription("测试商品描述");
        productCreateDTO.setPrice(new BigDecimal(999.99));
        productCreateDTO.setStock(100);
        productCreateDTO.setCategory("测试分类");
        productCreateDTO.setBrand("测试品牌");
        productCreateDTO.setImageUrl("https://example.com/test.jpg");
        productCreateDTO.setStatus(1);

        productService.createProduct(productCreateDTO);

        // 根据分类获取商品
        List<ProductVO> productVOList = productService.getProductsByCategory("测试分类");
        assertNotNull(productVOList);
        assertTrue(productVOList.size() >= 1);
    }

    @Test
    void testGetProductsByBrand() {
        // 先创建一个商品
        ProductCreateDTO productCreateDTO = new ProductCreateDTO();
        productCreateDTO.setProductName("测试商品");
        productCreateDTO.setDescription("测试商品描述");
        productCreateDTO.setPrice(new BigDecimal(999.99));
        productCreateDTO.setStock(100);
        productCreateDTO.setCategory("测试分类");
        productCreateDTO.setBrand("测试品牌");
        productCreateDTO.setImageUrl("https://example.com/test.jpg");
        productCreateDTO.setStatus(1);

        productService.createProduct(productCreateDTO);

        // 根据品牌获取商品
        List<ProductVO> productVOList = productService.getProductsByBrand("测试品牌");
        assertNotNull(productVOList);
        assertTrue(productVOList.size() >= 1);
    }
}
