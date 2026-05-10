package com.orderx.product.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.orderx.product.dto.ProductCreateDTO;
import com.orderx.product.dto.ProductUpdateDTO;
import com.orderx.product.entity.FlashSaleProduct;
import com.orderx.product.entity.Product;
import com.orderx.product.vo.FlashSaleProductVO;
import com.orderx.product.vo.ProductVO;

import java.util.List;

public interface ProductService extends IService<Product> {
    ProductVO createProduct(ProductCreateDTO productCreateDTO);
    ProductVO updateProduct(ProductUpdateDTO productUpdateDTO);
    ProductVO getProductById(Long id);
    List<ProductVO> getProducts(int page, int size);
    boolean deleteProduct(Long id);
    List<ProductVO> getProductsByCategory(String category);
    List<ProductVO> getProductsByBrand(String brand);
    List<ProductVO> searchProducts(String keyword);
    List<ProductVO> getHotProducts();
    List<ProductVO> getNewProducts();
    List<FlashSaleProductVO> getFlashSaleProducts();
    List<String> getCategories();
    List<String> getBrands();
}
