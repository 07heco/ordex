package com.orderx.stock.service;

import com.orderx.common.exception.BusinessException;
import com.orderx.stock.dto.StockCreateDTO;
import com.orderx.stock.dto.StockLockDTO;
import com.orderx.stock.dto.StockReduceDTO;
import com.orderx.stock.dto.StockUnlockDTO;
import com.orderx.stock.dto.StockUpdateDTO;
import com.orderx.stock.vo.StockVO;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
public class StockServiceTest {

    @Autowired
    private StockService stockService;

    @Test
    public void testCreateStock() {
        StockCreateDTO stockCreateDTO = new StockCreateDTO();
        stockCreateDTO.setProductId(1L);
        stockCreateDTO.setQuantity(100);

        StockVO stockVO = stockService.createStock(stockCreateDTO);
        assertNotNull(stockVO);
        assertEquals(1L, stockVO.getProductId());
        assertEquals(100, stockVO.getQuantity());
        assertEquals(0, stockVO.getLockedQuantity());
        assertEquals(100, stockVO.getAvailableQuantity());
    }

    @Test
    public void testUpdateStock() {
        // 先创建库存
        StockCreateDTO stockCreateDTO = new StockCreateDTO();
        stockCreateDTO.setProductId(2L);
        stockCreateDTO.setQuantity(100);
        StockVO createdStock = stockService.createStock(stockCreateDTO);

        // 更新库存
        StockUpdateDTO stockUpdateDTO = new StockUpdateDTO();
        stockUpdateDTO.setId(createdStock.getId());
        stockUpdateDTO.setQuantity(200);

        StockVO updatedStock = stockService.updateStock(stockUpdateDTO);
        assertNotNull(updatedStock);
        assertEquals(200, updatedStock.getQuantity());
        assertEquals(200, updatedStock.getAvailableQuantity());
    }

    @Test
    public void testGetStockById() {
        // 先创建库存
        StockCreateDTO stockCreateDTO = new StockCreateDTO();
        stockCreateDTO.setProductId(3L);
        stockCreateDTO.setQuantity(100);
        StockVO createdStock = stockService.createStock(stockCreateDTO);

        // 根据ID查询
        StockVO stockVO = stockService.getStockById(createdStock.getId());
        assertNotNull(stockVO);
        assertEquals(createdStock.getId(), stockVO.getId());
    }

    @Test
    public void testGetStockByProductId() {
        // 先创建库存
        StockCreateDTO stockCreateDTO = new StockCreateDTO();
        stockCreateDTO.setProductId(4L);
        stockCreateDTO.setQuantity(100);
        stockService.createStock(stockCreateDTO);

        // 根据商品ID查询
        StockVO stockVO = stockService.getStockByProductId(4L);
        assertNotNull(stockVO);
        assertEquals(4L, stockVO.getProductId());
    }

    @Test
    public void testLockStock() {
        // 先创建库存
        StockCreateDTO stockCreateDTO = new StockCreateDTO();
        stockCreateDTO.setProductId(5L);
        stockCreateDTO.setQuantity(100);
        stockService.createStock(stockCreateDTO);

        // 锁定库存
        StockLockDTO stockLockDTO = new StockLockDTO();
        stockLockDTO.setProductId(5L);
        stockLockDTO.setQuantity(10);
        stockLockDTO.setOrderNo("ORDER_001");

        boolean result = stockService.lockStock(stockLockDTO);
        assertTrue(result);

        // 验证库存状态
        StockVO stockVO = stockService.getStockByProductId(5L);
        assertEquals(10, stockVO.getLockedQuantity());
        assertEquals(90, stockVO.getAvailableQuantity());
    }

    @Test
    public void testUnlockStock() {
        // 先创建库存并锁定
        StockCreateDTO stockCreateDTO = new StockCreateDTO();
        stockCreateDTO.setProductId(6L);
        stockCreateDTO.setQuantity(100);
        stockService.createStock(stockCreateDTO);

        StockLockDTO stockLockDTO = new StockLockDTO();
        stockLockDTO.setProductId(6L);
        stockLockDTO.setQuantity(10);
        stockLockDTO.setOrderNo("ORDER_002");
        stockService.lockStock(stockLockDTO);

        // 解锁库存
        StockUnlockDTO stockUnlockDTO = new StockUnlockDTO();
        stockUnlockDTO.setProductId(6L);
        stockUnlockDTO.setQuantity(10);
        stockUnlockDTO.setOrderNo("ORDER_002");

        boolean result = stockService.unlockStock(stockUnlockDTO);
        assertTrue(result);

        // 验证库存状态
        StockVO stockVO = stockService.getStockByProductId(6L);
        assertEquals(0, stockVO.getLockedQuantity());
        assertEquals(100, stockVO.getAvailableQuantity());
    }

    @Test
    public void testReduceStock() {
        // 先创建库存并锁定
        StockCreateDTO stockCreateDTO = new StockCreateDTO();
        stockCreateDTO.setProductId(7L);
        stockCreateDTO.setQuantity(100);
        stockService.createStock(stockCreateDTO);

        StockLockDTO stockLockDTO = new StockLockDTO();
        stockLockDTO.setProductId(7L);
        stockLockDTO.setQuantity(10);
        stockLockDTO.setOrderNo("ORDER_003");
        stockService.lockStock(stockLockDTO);

        // 减少库存
        StockReduceDTO stockReduceDTO = new StockReduceDTO();
        stockReduceDTO.setProductId(7L);
        stockReduceDTO.setQuantity(10);
        stockReduceDTO.setOrderNo("ORDER_003");

        boolean result = stockService.reduceStock(stockReduceDTO);
        assertTrue(result);

        // 验证库存状态
        StockVO stockVO = stockService.getStockByProductId(7L);
        assertEquals(90, stockVO.getQuantity());
        assertEquals(0, stockVO.getLockedQuantity());
    }

    @Test
    public void testCreateStockWithExistingProduct() {
        // 先创建库存
        StockCreateDTO stockCreateDTO = new StockCreateDTO();
        stockCreateDTO.setProductId(8L);
        stockCreateDTO.setQuantity(100);
        stockService.createStock(stockCreateDTO);

        // 尝试为同一商品创建库存，应该抛出异常
        assertThrows(BusinessException.class, () -> {
            stockService.createStock(stockCreateDTO);
        });
    }
}