package com.orderx.product.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.orderx.common.utils.CacheUtil;
import com.orderx.product.dto.ProductCreateDTO;
import com.orderx.product.dto.ProductUpdateDTO;
import com.orderx.product.entity.FlashSaleProduct;
import com.orderx.product.entity.HotProduct;
import com.orderx.product.entity.NewProduct;
import com.orderx.product.entity.Product;
import com.orderx.product.mapper.FlashSaleProductMapper;
import com.orderx.product.mapper.HotProductMapper;
import com.orderx.product.mapper.NewProductMapper;
import com.orderx.product.mapper.ProductMapper;
import com.orderx.product.service.ProductService;
import com.orderx.product.vo.FlashSaleProductVO;
import com.orderx.product.vo.ProductVO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProductServiceImpl extends ServiceImpl<ProductMapper, Product> implements ProductService {

    @Autowired
    private CacheUtil cacheUtil;

    @Autowired
    private HotProductMapper hotProductMapper;

    @Autowired
    private NewProductMapper newProductMapper;

    @Autowired
    private FlashSaleProductMapper flashSaleProductMapper;

    private static final String PRODUCT_CACHE_KEY_PREFIX = "product:";
    
    @Override
    public ProductVO createProduct(ProductCreateDTO productCreateDTO) {
        Product product = new Product();
        product.setProductName(productCreateDTO.getProductName());
        product.setDescription(productCreateDTO.getDescription());
        product.setPrice(productCreateDTO.getPrice());
        product.setStock(productCreateDTO.getStock());
        product.setCategory(productCreateDTO.getCategory());
        product.setBrand(productCreateDTO.getBrand());
        product.setImageUrl(productCreateDTO.getImageUrl());
        product.setStatus(productCreateDTO.getStatus());
        save(product);
        ProductVO productVO = convertToVO(product);
        // 缓存新创建的商品
        cacheUtil.put(PRODUCT_CACHE_KEY_PREFIX + product.getId(), productVO);
        return productVO;
    }

    @Override
    public ProductVO updateProduct(ProductUpdateDTO productUpdateDTO) {
        Product product = getById(productUpdateDTO.getId());
        if (product == null) {
            throw new RuntimeException("商品不存在");
        }
        product.setProductName(productUpdateDTO.getProductName());
        product.setDescription(productUpdateDTO.getDescription());
        product.setPrice(productUpdateDTO.getPrice());
        product.setStock(productUpdateDTO.getStock());
        product.setCategory(productUpdateDTO.getCategory());
        product.setBrand(productUpdateDTO.getBrand());
        product.setImageUrl(productUpdateDTO.getImageUrl());
        product.setStatus(productUpdateDTO.getStatus());
        updateById(product);
        ProductVO productVO = convertToVO(product);
        // 更新缓存
        cacheUtil.put(PRODUCT_CACHE_KEY_PREFIX + product.getId(), productVO);
        return productVO;
    }

    @Override
    public ProductVO getProductById(Long id) {
        // 先从缓存获取
        ProductVO productVO = cacheUtil.get(PRODUCT_CACHE_KEY_PREFIX + id, ProductVO.class);
        if (productVO != null) {
            return productVO;
        }

        // 缓存未命中，从数据库查询
        Product product = getById(id);
        if (product == null) {
            throw new RuntimeException("商品不存在");
        }
        productVO = convertToVO(product);
        // 存入缓存
        cacheUtil.put(PRODUCT_CACHE_KEY_PREFIX + id, productVO);
        return productVO;
    }

    @Override
    public List<ProductVO> getProducts(int page, int size) {
        Page<Product> productPage = page(new Page<>(page, size));
        return productPage.getRecords().stream().map(this::convertToVO).collect(Collectors.toList());
    }

    @Override
    public boolean deleteProduct(Long id) {
        boolean result = removeById(id);
        if (result) {
            // 清除缓存
            cacheUtil.delete(PRODUCT_CACHE_KEY_PREFIX + id);
        }
        return result;
    }

    @Override
    public List<ProductVO> getProductsByCategory(String category) {
        List<Product> products = lambdaQuery().eq(Product::getCategory, category).list();
        return products.stream().map(this::convertToVO).collect(Collectors.toList());
    }

    @Override
    public List<ProductVO> getProductsByBrand(String brand) {
        List<Product> products = lambdaQuery().eq(Product::getBrand, brand).list();
        return products.stream().map(this::convertToVO).collect(Collectors.toList());
    }

    @Override
    public List<ProductVO> searchProducts(String keyword) {
        List<Product> products = lambdaQuery()
                .like(Product::getProductName, keyword)
                .or()
                .like(Product::getDescription, keyword)
                .list();
        return products.stream().map(this::convertToVO).collect(Collectors.toList());
    }

    @Override
    public List<ProductVO> getHotProducts() {
        QueryWrapper<HotProduct> queryWrapper = new QueryWrapper<>();
        queryWrapper.orderByAsc("sort_order");
        List<HotProduct> hotProductList = hotProductMapper.selectList(queryWrapper);
        
        List<ProductVO> result = new ArrayList<>();
        for (HotProduct hotProduct : hotProductList) {
            Product product = getById(hotProduct.getProductId());
            if (product != null) {
                result.add(convertToVO(product));
            }
        }
        return result;
    }

    @Override
    public List<ProductVO> getNewProducts() {
        QueryWrapper<NewProduct> queryWrapper = new QueryWrapper<>();
        queryWrapper.orderByAsc("sort_order");
        List<NewProduct> newProductList = newProductMapper.selectList(queryWrapper);
        
        List<ProductVO> result = new ArrayList<>();
        for (NewProduct newProduct : newProductList) {
            Product product = getById(newProduct.getProductId());
            if (product != null) {
                result.add(convertToVO(product));
            }
        }
        return result;
    }

    @Override
    public List<FlashSaleProductVO> getFlashSaleProducts() {
        QueryWrapper<FlashSaleProduct> queryWrapper = new QueryWrapper<>();
        queryWrapper.orderByAsc("sort_order");
        List<FlashSaleProduct> flashSaleProductList = flashSaleProductMapper.selectList(queryWrapper);
        
        List<FlashSaleProductVO> result = new ArrayList<>();
        for (FlashSaleProduct flashSaleProduct : flashSaleProductList) {
            FlashSaleProductVO vo = new FlashSaleProductVO();
            vo.setId(flashSaleProduct.getId());
            vo.setProductId(flashSaleProduct.getProductId());
            vo.setProductName(flashSaleProduct.getProductName());
            vo.setImageUrl(flashSaleProduct.getImageUrl());
            vo.setFlashSalePrice(flashSaleProduct.getFlashSalePrice());
            vo.setOriginalPrice(flashSaleProduct.getOriginalPrice());
            vo.setStock(flashSaleProduct.getStock());
            vo.setSold(flashSaleProduct.getSold());
            vo.setStartTime(flashSaleProduct.getStartTime());
            vo.setEndTime(flashSaleProduct.getEndTime());
            vo.setSortOrder(flashSaleProduct.getSortOrder());
            vo.setCreateTime(flashSaleProduct.getCreateTime());
            vo.setUpdateTime(flashSaleProduct.getUpdateTime());
            
            result.add(vo);
        }
        return result;
    }

    private ProductVO convertToVO(Product product) {
        ProductVO productVO = new ProductVO();
        productVO.setId(product.getId());
        productVO.setProductName(product.getProductName());
        productVO.setDescription(product.getDescription());
        productVO.setPrice(product.getPrice());
        productVO.setStock(product.getStock());
        productVO.setCategory(product.getCategory());
        productVO.setBrand(product.getBrand());
        productVO.setImageUrl(product.getImageUrl());
        productVO.setStatus(product.getStatus());
        productVO.setCreateTime(product.getCreateTime());
        productVO.setUpdateTime(product.getUpdateTime());
        return productVO;
    }

    @Override
    public List<String> getCategories() {
        return lambdaQuery()
                .select(Product::getCategory)
                .groupBy(Product::getCategory)
                .list()
                .stream()
                .map(Product::getCategory)
                .collect(Collectors.toList());
    }

    @Override
    public List<String> getBrands() {
        return lambdaQuery()
                .select(Product::getBrand)
                .groupBy(Product::getBrand)
                .list()
                .stream()
                .map(Product::getBrand)
                .collect(Collectors.toList());
    }
}
