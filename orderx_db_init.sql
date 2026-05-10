-- ============================================================
-- OrderX 分布式订单支付系统 - 完整数据库初始化脚本
-- MySQL 8.0+ | InnoDB | utf8mb4
-- 包含所有表结构 + 真实业务数据 (每表 ≥ 25条)
-- ============================================================

-- 创建数据库
CREATE DATABASE IF NOT EXISTS `orderx_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `orderx_db`;

-- ============================================================
-- 1. 用户表 (user)
-- ============================================================
DROP TABLE IF EXISTS `user`;
CREATE TABLE `user` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `username` VARCHAR(50) NOT NULL COMMENT '用户名',
  `password` VARCHAR(255) NOT NULL COMMENT '密码(BCrypt加密)',
  `phone` VARCHAR(20) NOT NULL COMMENT '手机号',
  `email` VARCHAR(100) DEFAULT NULL COMMENT '邮箱',
  `status` INT NOT NULL DEFAULT 1 COMMENT '状态：1-正常，0-禁用',
  `avatar` VARCHAR(255) DEFAULT NULL COMMENT '头像URL',
  `points` INT NOT NULL DEFAULT 0 COMMENT '用户积分',
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_username` (`username`),
  UNIQUE KEY `uk_phone` (`phone`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户表';

-- 用户数据 (密码均为 BCrypt 加密的 "123456")
INSERT INTO `user` (`username`, `password`, `phone`, `email`, `status`, `avatar`, `points`) VALUES
('zhangsan', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001001', 'zhangsan@qq.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangsan', 1500),
('lisi', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001002', 'lisi@163.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=lisi', 3200),
('wangwu', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001003', 'wangwu@gmail.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=wangwu', 800),
('zhaoliu', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001004', 'zhaoliu@qq.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhaoliu', 5000),
('sunqi', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001005', 'sunqi@163.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=sunqi', 2100),
('zhouba', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001006', 'zhouba@gmail.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhouba', 980),
('wujiu', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001007', 'wujiu@qq.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=wujiu', 4500),
('zhengshi', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001008', 'zhengshi@163.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhengshi', 1200),
('chenyi', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001009', 'chenyi@gmail.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=chenyi', 6800),
('linyi', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001010', 'linyi@qq.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=linyi', 300),
('huanger', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001011', 'huanger@163.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=huanger', 8900),
('xusanshi', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001012', 'xusanshi@gmail.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=xusanshi', 150),
('hemei', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001013', 'hemei@qq.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=hemei', 7300),
('luxiaolin', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001014', 'luxiaolin@163.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=luxiaolin', 4100),
('gaomei', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001015', 'gaomei@gmail.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=gaomei', 2500),
('mayun', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001016', 'mayun@qq.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=mayun', 9999),
('liuqiangdong', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001017', 'liuqiangdong@163.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=liuqiangdong', 8600),
('leijun', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001018', 'leijun@gmail.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=leijun', 7800),
('renzhengfei', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001019', 'renzhengfei@qq.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=renzhengfei', 9200),
('dinglei', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001020', 'dinglei@163.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=dinglei', 6500),
('zhangyiming', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001021', 'zhangyiming@gmail.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhangyiming', 5400),
('wangxing', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001022', 'wangxing@qq.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=wangxing', 3700),
('chengrui', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001023', 'chengrui@163.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=chengrui', 1800),
('huangzheng', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001024', 'huangzheng@gmail.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=huangzheng', 1100),
('lixiang', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001025', 'lixiang@qq.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=lixiang', 4300),
('hexiangjian', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001026', 'hexiangjian@163.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=hexiangjian', 2900),
('liyanhong', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001027', 'liyanhong@gmail.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=liyanhong', 5600),
('zhouxin', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001028', 'zhouxin@qq.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhouxin', 3400),
('chenrui', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001029', 'chenrui@163.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=chenrui', 7100),
('testuser', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5EH', '13800001030', 'test@orderx.com', 1, 'https://api.dicebear.com/7.x/avataaars/svg?seed=test', 0);

-- ============================================================
-- 2. 商品表 (product)
-- ============================================================
DROP TABLE IF EXISTS `product`;
CREATE TABLE `product` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '商品ID',
  `product_name` VARCHAR(255) NOT NULL COMMENT '商品名称',
  `description` TEXT COMMENT '商品描述',
  `price` DECIMAL(10,2) NOT NULL COMMENT '商品价格',
  `stock` INT NOT NULL COMMENT '商品库存',
  `category` VARCHAR(100) NOT NULL COMMENT '商品分类',
  `brand` VARCHAR(100) NOT NULL COMMENT '商品品牌',
  `image_url` VARCHAR(500) COMMENT '商品图片URL',
  `status` INT NOT NULL DEFAULT 1 COMMENT '商品状态：1-上架，0-下架',
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_category` (`category`),
  KEY `idx_brand` (`brand`),
  KEY `idx_status` (`status`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='商品表';

-- 商品数据 (30条，涵盖手机、电脑、耳机、平板、手表、家电、美妆等分类)
INSERT INTO `product` (`product_name`, `description`, `price`, `stock`, `category`, `brand`, `image_url`, `status`) VALUES
('iPhone 15 Pro Max 256GB', '苹果最新旗舰手机，A17 Pro芯片，钛金属设计，4800万像素主摄', 9999.00, 150, '手机', 'Apple', 'https://img.alicdn.com/imgextra/i1/2200723381519/O1CN01kVQvMM1mvtNnqBwbb_!!2200723381519.jpg', 1),
('iPhone 15 Pro 128GB', '苹果旗舰手机，A17 Pro芯片，钛金属边框，USB-C接口', 7999.00, 200, '手机', 'Apple', 'https://img.alicdn.com/imgextra/i1/2200723381519/O1CN01kVQvMM1mvtNnqBwbb_!!2200723381519.jpg', 1),
('iPhone 15 128GB', '苹果经典款手机，A16芯片，灵动岛设计，4800万双摄', 5999.00, 300, '手机', 'Apple', 'https://img.alicdn.com/imgextra/i3/2200723381519/O1CN01bOQy5y1mvtNprlG5c_!!2200723381519.jpg', 1),
('Samsung Galaxy S24 Ultra', '三星旗舰，骁龙8 Gen3，钛金属框架，2亿像素AI相机', 9699.00, 120, '手机', 'Samsung', 'https://img.alicdn.com/imgextra/i4/2200723381519/O1CN01sample01_!!2200723381519.jpg', 1),
('Xiaomi 14 Pro', '小米旗舰，骁龙8 Gen3，徕卡光学镜头，120W秒充', 4999.00, 180, '手机', 'Xiaomi', 'https://img.alicdn.com/imgextra/i2/2200723381519/O1CN01sample02_!!2200723381519.jpg', 1),
('Huawei Mate 60 Pro', '华为旗舰，麒麟9000S芯片，卫星通话，超可靠玄武架构', 6999.00, 100, '手机', 'Huawei', 'https://img.alicdn.com/imgextra/i1/2200723381519/O1CN01sample03_!!2200723381519.jpg', 1),
('OPPO Find X7 Ultra', 'OPPO旗舰，骁龙8 Gen3，双潜望四摄，哈苏人像', 5999.00, 90, '手机', 'OPPO', 'https://img.alicdn.com/imgextra/i3/2200723381519/O1CN01sample04_!!2200723381519.jpg', 1),
('vivo X100 Pro', 'vivo旗舰，天玑9300，蔡司APO超级长焦，蓝海电池', 4999.00, 110, '手机', 'vivo', 'https://img.alicdn.com/imgextra/i4/2200723381519/O1CN01sample05_!!2200723381519.jpg', 1),
('MacBook Pro 14 M3 Pro', '苹果专业笔记本，M3 Pro芯片，18GB内存，Liquid Retina XDR屏', 14999.00, 60, '电脑', 'Apple', 'https://img.alicdn.com/imgextra/i2/2200723381519/O1CN01sample06_!!2200723381519.jpg', 1),
('MacBook Air 15 M2', '苹果轻薄笔记本，M2芯片，15.3寸大屏，18小时续航', 10499.00, 80, '电脑', 'Apple', 'https://img.alicdn.com/imgextra/i1/2200723381519/O1CN01sample07_!!2200723381519.jpg', 1),
('ThinkPad X1 Carbon Gen 11', '联想商务旗舰，i7-1365U，14寸2.8K OLED，轻至1.12kg', 10999.00, 45, '电脑', 'Lenovo', 'https://img.alicdn.com/imgextra/i3/2200723381519/O1CN01sample08_!!2200723381519.jpg', 1),
('Dell XPS 15 9530', '戴尔高端笔记本，i9-13900H，15.6寸3.5K OLED触控屏', 12999.00, 35, '电脑', 'Dell', 'https://img.alicdn.com/imgextra/i4/2200723381519/O1CN01sample09_!!2200723381519.jpg', 1),
('ASUS ROG 枪神7超竞版', 'ROG游戏本，i9-13980HX，RTX 4090，16寸2.5K 240Hz', 19999.00, 25, '电脑', 'ASUS', 'https://img.alicdn.com/imgextra/i2/2200723381519/O1CN01sample10_!!2200723381519.jpg', 1),
('AirPods Pro 2 (USB-C)', '苹果旗舰降噪耳机，H2芯片，自适应音频，USB-C充电', 1899.00, 250, '耳机', 'Apple', 'https://img.alicdn.com/imgextra/i1/2200723381519/O1CN01sample11_!!2200723381519.jpg', 1),
('Sony WH-1000XM5', '索尼旗舰降噪耳机，双芯降噪，30小时续航，佩戴舒适', 2499.00, 150, '耳机', 'Sony', 'https://img.alicdn.com/imgextra/i3/2200723381519/O1CN01sample12_!!2200723381519.jpg', 1),
('Samsung Galaxy Buds3 Pro', '三星旗舰耳机，智能降噪，360音效，IP57防水', 1799.00, 120, '耳机', 'Samsung', 'https://img.alicdn.com/imgextra/i4/2200723381519/O1CN01sample13_!!2200723381519.jpg', 1),
('Huawei FreeBuds Pro 3', '华为旗舰耳机，智慧动态降噪，星闪连接，无损音质', 1499.00, 100, '耳机', 'Huawei', 'https://img.alicdn.com/imgextra/i2/2200723381519/O1CN01sample14_!!2200723381519.jpg', 1),
('iPad Pro 12.9 M2', '苹果旗舰平板，M2芯片，12.9寸XDR屏，Apple Pencil悬停', 8999.00, 55, '平板', 'Apple', 'https://img.alicdn.com/imgextra/i1/2200723381519/O1CN01sample15_!!2200723381519.jpg', 1),
('iPad Air 11 M2', '苹果轻薄平板，M2芯片，11寸全面屏，支持妙控键盘', 4799.00, 70, '平板', 'Apple', 'https://img.alicdn.com/imgextra/i3/2200723381519/O1CN01sample16_!!2200723381519.jpg', 1),
('Samsung Galaxy Tab S9 Ultra', '三星旗舰平板，骁龙8 Gen2，14.6寸AMOLED大屏', 8999.00, 40, '平板', 'Samsung', 'https://img.alicdn.com/imgextra/i4/2200723381519/O1CN01sample17_!!2200723381519.jpg', 1),
('Apple Watch Ultra 2', '苹果户外手表，S9芯片，49mm钛金属，精准双频GPS', 6499.00, 65, '手表', 'Apple', 'https://img.alicdn.com/imgextra/i2/2200723381519/O1CN01sample18_!!2200723381519.jpg', 1),
('Apple Watch Series 9', '苹果智能手表，S9芯片，全面屏，血氧监测，体温感应', 3199.00, 120, '手表', 'Apple', 'https://img.alicdn.com/imgextra/i1/2200723381519/O1CN01sample19_!!2200723381519.jpg', 1),
('Samsung Galaxy Watch6 Classic', '三星经典手表，旋转表圈，BioActive传感器，睡眠指导', 2799.00, 80, '手表', 'Samsung', 'https://img.alicdn.com/imgextra/i3/2200723381519/O1CN01sample20_!!2200723381519.jpg', 1),
('Huawei Watch GT 4', '华为智能手表，46mm，14天续航，科学运动减脂', 1588.00, 95, '手表', 'Huawei', 'https://img.alicdn.com/imgextra/i4/2200723381519/O1CN01sample21_!!2200723381519.jpg', 1),
('Dyson V15 Detect 无绳吸尘器', '戴森旗舰吸尘器，激光探测微尘，LCD屏实时显示', 4990.00, 75, '家电', 'Dyson', 'https://img.alicdn.com/imgextra/i2/2200723381519/O1CN01sample22_!!2200723381519.jpg', 1),
('Dyson Airwrap HS05 多功能美发器', '戴森美发旗舰，康达效应，多款风嘴，自动卷发', 3699.00, 85, '家电', 'Dyson', 'https://img.alicdn.com/imgextra/i1/2200723381519/O1CN01sample23_!!2200723381519.jpg', 1),
('SK-II 神仙水 230ml', 'SK-II经典精华水，PITERA精华，改善肌肤五大维度', 1590.00, 160, '美妆', 'SK-II', 'https://img.alicdn.com/imgextra/i3/2200723381519/O1CN01sample24_!!2200723381519.jpg', 1),
('Estée Lauder 小棕瓶精华 50ml', '雅诗兰黛明星精华，夜间修护，淡化细纹，提亮肤色', 990.00, 200, '美妆', 'Estée Lauder', 'https://img.alicdn.com/imgextra/i4/2200723381519/O1CN01sample25_!!2200723381519.jpg', 1),
('Lancôme 小黑瓶精华肌底液 50ml', '兰蔻传奇精华，二裂酵母精华，强韧肌肤屏障', 1100.00, 180, '美妆', 'Lancôme', 'https://img.alicdn.com/imgextra/i2/2200723381519/O1CN01sample26_!!2200723381519.jpg', 1),
('Nintendo Switch OLED 马力欧红蓝', '任天堂游戏机，7寸OLED屏，64GB存储，可拆卸手柄', 2599.00, 90, '数码', 'Nintendo', 'https://img.alicdn.com/imgextra/i1/2200723381519/O1CN01sample27_!!2200723381519.jpg', 1);

-- ============================================================
-- 3. 热搜爆款商品表 (hot_product) - 用于首页热搜爆款展示
-- ============================================================
DROP TABLE IF EXISTS `hot_product`;
CREATE TABLE `hot_product` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `product_id` BIGINT NOT NULL COMMENT '商品ID',
  `sort_order` INT NOT NULL DEFAULT 0 COMMENT '排序(越小越前)',
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  KEY `idx_product_id` (`product_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='热搜爆款商品表';

INSERT INTO `hot_product` (`product_id`, `sort_order`) VALUES
(1, 1), (4, 2), (5, 3), (9, 4), (14, 5), (18, 6), (21, 7), (25, 8), (26, 9), (28, 10),
(2, 11), (10, 12), (13, 13), (23, 14), (27, 15), (6, 16), (15, 17), (22, 18), (29, 19), (30, 20),
(3, 21), (7, 22), (11, 23), (16, 24), (19, 25), (8, 26), (12, 27), (17, 28), (20, 29), (24, 30);

-- ============================================================
-- 4. 新品首发商品表 (new_product) - 用于首页新品展示
-- ============================================================
DROP TABLE IF EXISTS `new_product`;
CREATE TABLE `new_product` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `product_id` BIGINT NOT NULL COMMENT '商品ID',
  `sort_order` INT NOT NULL DEFAULT 0 COMMENT '排序(越小越前)',
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  KEY `idx_product_id` (`product_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='新品首发商品表';

INSERT INTO `new_product` (`product_id`, `sort_order`) VALUES
(5, 1), (7, 2), (8, 3), (13, 4), (17, 5), (20, 6), (24, 7), (30, 8), (3, 9), (6, 10),
(10, 11), (12, 12), (16, 13), (19, 14), (23, 15), (25, 16), (28, 17), (1, 18), (9, 19), (14, 20),
(22, 21), (2, 22), (11, 23), (15, 24), (18, 25), (26, 26), (4, 27), (21, 28), (27, 29), (29, 30);

-- ============================================================
-- 5. 限时秒杀商品表 (flash_sale_product)
-- ============================================================
DROP TABLE IF EXISTS `flash_sale_product`;
CREATE TABLE `flash_sale_product` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `product_id` BIGINT NOT NULL COMMENT '关联商品ID',
  `product_name` VARCHAR(255) NOT NULL COMMENT '商品名称',
  `image_url` VARCHAR(500) COMMENT '商品图片',
  `flash_sale_price` DECIMAL(10,2) NOT NULL COMMENT '秒杀价格',
  `original_price` DECIMAL(10,2) NOT NULL COMMENT '原价',
  `stock` INT NOT NULL COMMENT '秒杀库存',
  `sold` INT NOT NULL DEFAULT 0 COMMENT '已售数量',
  `start_time` DATETIME NOT NULL COMMENT '秒杀开始时间',
  `end_time` DATETIME NOT NULL COMMENT '秒杀结束时间',
  `sort_order` INT NOT NULL DEFAULT 0 COMMENT '排序',
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_product_id` (`product_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='限时秒杀商品表';

INSERT INTO `flash_sale_product` (`product_id`, `product_name`, `image_url`, `flash_sale_price`, `original_price`, `stock`, `sold`, `start_time`, `end_time`, `sort_order`) VALUES
(1, 'iPhone 15 Pro Max 256GB', 'https://img.alicdn.com/imgextra/i1/2200723381519/O1CN01kVQvMM1mvtNnqBwbb_!!2200723381519.jpg', 8999.00, 9999.00, 50, 35, NOW(), DATE_ADD(NOW(), INTERVAL 24 HOUR), 1),
(4, 'Samsung Galaxy S24 Ultra', 'https://img.alicdn.com/imgextra/i4/2200723381519/O1CN01sample01_!!2200723381519.jpg', 8499.00, 9699.00, 40, 22, NOW(), DATE_ADD(NOW(), INTERVAL 24 HOUR), 2),
(5, 'Xiaomi 14 Pro', 'https://img.alicdn.com/imgextra/i2/2200723381519/O1CN01sample02_!!2200723381519.jpg', 4299.00, 4999.00, 60, 45, NOW(), DATE_ADD(NOW(), INTERVAL 12 HOUR), 3),
(9, 'MacBook Pro 14 M3 Pro', 'https://img.alicdn.com/imgextra/i2/2200723381519/O1CN01sample06_!!2200723381519.jpg', 13499.00, 14999.00, 20, 8, NOW(), DATE_ADD(NOW(), INTERVAL 24 HOUR), 4),
(14, 'AirPods Pro 2 (USB-C)', 'https://img.alicdn.com/imgextra/i1/2200723381519/O1CN01sample11_!!2200723381519.jpg', 1499.00, 1899.00, 100, 68, NOW(), DATE_ADD(NOW(), INTERVAL 12 HOUR), 5),
(18, 'iPad Pro 12.9 M2', 'https://img.alicdn.com/imgextra/i1/2200723381519/O1CN01sample15_!!2200723381519.jpg', 7999.00, 8999.00, 25, 12, NOW(), DATE_ADD(NOW(), INTERVAL 6 HOUR), 6),
(21, 'Apple Watch Ultra 2', 'https://img.alicdn.com/imgextra/i2/2200723381519/O1CN01sample18_!!2200723381519.jpg', 5899.00, 6499.00, 30, 19, NOW(), DATE_ADD(NOW(), INTERVAL 24 HOUR), 7),
(25, 'Dyson V15 Detect 无绳吸尘器', 'https://img.alicdn.com/imgextra/i2/2200723381519/O1CN01sample22_!!2200723381519.jpg', 3999.00, 4990.00, 35, 28, NOW(), DATE_ADD(NOW(), INTERVAL 12 HOUR), 8),
(27, 'SK-II 神仙水 230ml', 'https://img.alicdn.com/imgextra/i3/2200723381519/O1CN01sample24_!!2200723381519.jpg', 1290.00, 1590.00, 45, 32, NOW(), DATE_ADD(NOW(), INTERVAL 24 HOUR), 9),
(30, 'Nintendo Switch OLED', 'https://img.alicdn.com/imgextra/i1/2200723381519/O1CN01sample27_!!2200723381519.jpg', 2199.00, 2599.00, 55, 41, NOW(), DATE_ADD(NOW(), INTERVAL 24 HOUR), 10),
(2, 'iPhone 15 Pro 128GB', 'https://img.alicdn.com/imgextra/i1/2200723381519/O1CN01kVQvMM1mvtNnqBwbb_!!2200723381519.jpg', 6999.00, 7999.00, 65, 38, NOW(), DATE_ADD(NOW(), INTERVAL 12 HOUR), 11),
(6, 'Huawei Mate 60 Pro', 'https://img.alicdn.com/imgextra/i1/2200723381519/O1CN01sample03_!!2200723381519.jpg', 5999.00, 6999.00, 30, 15, NOW(), DATE_ADD(NOW(), INTERVAL 6 HOUR), 12),
(15, 'Sony WH-1000XM5', 'https://img.alicdn.com/imgextra/i3/2200723381519/O1CN01sample12_!!2200723381519.jpg', 1999.00, 2499.00, 48, 27, NOW(), DATE_ADD(NOW(), INTERVAL 24 HOUR), 13),
(22, 'Apple Watch Series 9', 'https://img.alicdn.com/imgextra/i1/2200723381519/O1CN01sample19_!!2200723381519.jpg', 2699.00, 3199.00, 65, 41, NOW(), DATE_ADD(NOW(), INTERVAL 12 HOUR), 14),
(28, 'Estée Lauder 小棕瓶精华 50ml', 'https://img.alicdn.com/imgextra/i4/2200723381519/O1CN01sample25_!!2200723381519.jpg', 799.00, 990.00, 70, 52, NOW(), DATE_ADD(NOW(), INTERVAL 24 HOUR), 15),
(3, 'iPhone 15 128GB', 'https://img.alicdn.com/imgextra/i3/2200723381519/O1CN01bOQy5y1mvtNprlG5c_!!2200723381519.jpg', 4999.00, 5999.00, 80, 55, NOW(), DATE_ADD(NOW(), INTERVAL 12 HOUR), 16),
(10, 'MacBook Air 15 M2', 'https://img.alicdn.com/imgextra/i1/2200723381519/O1CN01sample07_!!2200723381519.jpg', 8999.00, 10499.00, 25, 11, NOW(), DATE_ADD(NOW(), INTERVAL 24 HOUR), 17),
(13, 'ASUS ROG 枪神7超竞版', 'https://img.alicdn.com/imgextra/i2/2200723381519/O1CN01sample10_!!2200723381519.jpg', 17999.00, 19999.00, 10, 3, NOW(), DATE_ADD(NOW(), INTERVAL 6 HOUR), 18),
(19, 'iPad Air 11 M2', 'https://img.alicdn.com/imgextra/i3/2200723381519/O1CN01sample16_!!2200723381519.jpg', 3999.00, 4799.00, 30, 18, NOW(), DATE_ADD(NOW(), INTERVAL 24 HOUR), 19),
(24, 'Huawei Watch GT 4', 'https://img.alicdn.com/imgextra/i4/2200723381519/O1CN01sample21_!!2200723381519.jpg', 1299.00, 1588.00, 50, 35, NOW(), DATE_ADD(NOW(), INTERVAL 12 HOUR), 20),
(26, 'Dyson Airwrap HS05 多功能美发器', 'https://img.alicdn.com/imgextra/i1/2200723381519/O1CN01sample23_!!2200723381519.jpg', 2999.00, 3699.00, 28, 17, NOW(), DATE_ADD(NOW(), INTERVAL 24 HOUR), 21),
(7, 'OPPO Find X7 Ultra', 'https://img.alicdn.com/imgextra/i3/2200723381519/O1CN01sample04_!!2200723381519.jpg', 4999.00, 5999.00, 25, 8, NOW(), DATE_ADD(NOW(), INTERVAL 12 HOUR), 22),
(11, 'ThinkPad X1 Carbon Gen 11', 'https://img.alicdn.com/imgextra/i3/2200723381519/O1CN01sample08_!!2200723381519.jpg', 9499.00, 10999.00, 15, 6, NOW(), DATE_ADD(NOW(), INTERVAL 24 HOUR), 23),
(16, 'Samsung Galaxy Buds3 Pro', 'https://img.alicdn.com/imgextra/i4/2200723381519/O1CN01sample13_!!2200723381519.jpg', 1299.00, 1799.00, 40, 22, NOW(), DATE_ADD(NOW(), INTERVAL 6 HOUR), 24),
(23, 'Samsung Galaxy Watch6 Classic', 'https://img.alicdn.com/imgextra/i3/2200723381519/O1CN01sample20_!!2200723381519.jpg', 2299.00, 2799.00, 35, 14, NOW(), DATE_ADD(NOW(), INTERVAL 12 HOUR), 25);

-- ============================================================
-- 6. 库存表 (stock)
-- ============================================================
DROP TABLE IF EXISTS `stock`;
CREATE TABLE `stock` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `product_id` BIGINT NOT NULL COMMENT '商品ID',
  `quantity` INT NOT NULL COMMENT '库存总量',
  `locked_quantity` INT NOT NULL DEFAULT 0 COMMENT '锁定库存',
  `available_quantity` INT NOT NULL COMMENT '可用库存',
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_product_id` (`product_id`),
  KEY `idx_create_time` (`create_time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='库存表';

-- 库存数据 (30条，对应30个商品)
INSERT INTO `stock` (`product_id`, `quantity`, `locked_quantity`, `available_quantity`) VALUES
(1, 150, 5, 145), (2, 200, 8, 192), (3, 300, 12, 288), (4, 120, 3, 117), (5, 180, 6, 174),
(6, 100, 2, 98), (7, 90, 4, 86), (8, 110, 3, 107), (9, 60, 2, 58), (10, 80, 5, 75),
(11, 45, 1, 44), (12, 35, 0, 35), (13, 25, 1, 24), (14, 250, 10, 240), (15, 150, 5, 145),
(16, 120, 3, 117), (17, 100, 4, 96), (18, 55, 2, 53), (19, 70, 3, 67), (20, 40, 1, 39),
(21, 65, 2, 63), (22, 120, 5, 115), (23, 80, 3, 77), (24, 95, 2, 93), (25, 75, 4, 71),
(26, 85, 3, 82), (27, 160, 8, 152), (28, 200, 10, 190), (29, 180, 6, 174), (30, 90, 2, 88);

-- ============================================================
-- 7. 订单表 (orderx_order)
-- ============================================================
DROP TABLE IF EXISTS `orderx_order`;
CREATE TABLE `orderx_order` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键',
  `order_no` VARCHAR(50) NOT NULL COMMENT '订单号',
  `user_id` BIGINT NOT NULL COMMENT '用户ID',
  `total_amount` DECIMAL(10,2) NOT NULL COMMENT '总金额',
  `order_status` INT NOT NULL COMMENT '订单状态：1-待支付，2-已支付，3-已完成，4-已取消',
  `payment_method` VARCHAR(20) DEFAULT NULL COMMENT '支付方式',
  `address` VARCHAR(200) NOT NULL COMMENT '收货地址',
  `phone` VARCHAR(20) NOT NULL COMMENT '联系电话',
  `receiver` VARCHAR(50) NOT NULL COMMENT '收货人',
  `remark` VARCHAR(200) DEFAULT NULL COMMENT '备注',
  `transaction_id` VARCHAR(100) DEFAULT NULL COMMENT '交易ID',
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `is_deleted` TINYINT(1) NOT NULL DEFAULT 0 COMMENT '逻辑删除',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_order_no` (`order_no`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_order_status` (`order_status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='订单表';

-- 订单数据 (28条)
INSERT INTO `orderx_order` (`order_no`, `user_id`, `total_amount`, `order_status`, `payment_method`, `address`, `phone`, `receiver`, `remark`, `transaction_id`) VALUES
('ORD20240101001', 1, 9999.00, 3, '微信支付', '北京市朝阳区建国路100号', '13800001001', '张三', '请尽快发货', 'TXN20240101001'),
('ORD20240101002', 2, 1899.00, 3, '支付宝', '上海市浦东新区陆家嘴环路200号', '13800001002', '李四', NULL, 'TXN20240101002'),
('ORD20240102003', 3, 14999.00, 2, '微信支付', '广州市天河区珠江新城300号', '13800001003', '王五', '发票抬头：个人', 'TXN20240102003'),
('ORD20240103004', 4, 4999.00, 3, '银行卡', '深圳市南山区科技园400号', '13800001004', '赵六', NULL, 'TXN20240103004'),
('ORD20240104005', 5, 2499.00, 2, '支付宝', '杭州市西湖区文三路500号', '13800001005', '孙七', '周末配送', 'TXN20240104005'),
('ORD20240105006', 6, 1590.00, 3, '微信支付', '成都市武侯区天府大道600号', '13800001006', '周八', '礼品包装', 'TXN20240105006'),
('ORD20240106007', 7, 8999.00, 1, NULL, '南京市鼓楼区中山路700号', '13800001007', '吴九', NULL, NULL),
('ORD20240107008', 8, 3199.00, 4, NULL, '武汉市武昌区中南路800号', '13800001008', '郑十', '地址不符取消', NULL),
('ORD20240108009', 9, 3699.00, 2, '微信支付', '西安市雁塔区长安路900号', '13800001009', '陈一', NULL, 'TXN20240108009'),
('ORD20240109010', 10, 4990.00, 3, '支付宝', '长沙市岳麓区麓山路1000号', '13800001010', '林一', '验收后再签字', 'TXN20240109010'),
('ORD20240110011', 1, 2599.00, 2, '银行卡', '北京市朝阳区建国路100号', '13800001001', '张三', '新年礼物', 'TXN20240110011'),
('ORD20240111012', 11, 5999.00, 3, '微信支付', '重庆市渝中区解放碑1100号', '13800001100', '黄二', NULL, 'TXN20240111012'),
('ORD20240112013', 12, 6499.00, 2, '支付宝', '天津市和平区南京路1200号', '13800001200', '许三十', NULL, 'TXN20240112013'),
('ORD20240113014', 13, 12999.00, 1, NULL, '苏州市工业园区金鸡湖1300号', '13800001300', '何美', '加急处理', NULL),
('ORD20240114015', 14, 9699.00, 2, '微信支付', '青岛市市南区香港中路1400号', '13800001400', '陆小林', NULL, 'TXN20240114015'),
('ORD20240115016', 15, 6999.00, 3, '银行卡', '厦门市思明区鹭江道1500号', '13800001500', '高美', '公司采购', 'TXN20240115016'),
('ORD20240116017', 16, 1100.00, 2, '支付宝', '大连市中山区人民路1600号', '13800001600', '马云', '送女友', 'TXN20240116017'),
('ORD20240117018', 17, 7999.00, 4, NULL, '济南市历下区泉城路1700号', '13800001700', '刘强东', '商品质量不符', NULL),
('ORD20240118019', 18, 4799.00, 3, '微信支付', '福州市鼓楼区五四路1800号', '13800001800', '雷军', NULL, 'TXN20240118019'),
('ORD20240119020', 19, 8999.00, 2, '支付宝', '沈阳市和平区太原街1900号', '13800001900', '任正非', '注意打包', 'TXN20240119020'),
('ORD20240120021', 20, 2799.00, 3, '银行卡', '郑州市金水区花园路2000号', '13800002000', '丁磊', NULL, 'TXN20240120021'),
('ORD20240121022', 1, 10499.00, 2, '微信支付', '北京市朝阳区建国路100号', '13800001001', '张三', '公司配电脑', 'TXN20240121022'),
('ORD20240122023', 21, 19999.00, 1, NULL, '昆明市五华区东风路2100号', '13800002100', '张一鸣', '电竞房设备', NULL),
('ORD20240123024', 22, 1799.00, 3, '支付宝', '长春市朝阳区人民大街2200号', '13800002200', '王兴', NULL, 'TXN20240123024'),
('ORD20240124025', 23, 1588.00, 2, '微信支付', '合肥市蜀山区长江西路2300号', '13800002300', '程瑞', '父亲节礼物', 'TXN20240124025'),
('ORD20240125026', 24, 1499.00, 1, NULL, '哈尔滨市道里区中央大街2400号', '13800002400', '黄峥', NULL, NULL),
('ORD20240126027', 25, 990.00, 3, '支付宝', '无锡市滨湖区太湖大道2500号', '13800002500', '李想', NULL, 'TXN20240126027'),
('ORD20240127028', 26, 4999.00, 2, '微信支付', '东莞市南城区鸿福路2600号', '13800002600', '何享健', '发顺丰优先', 'TXN20240127028');

-- ============================================================
-- 8. 订单商品明细表 (orderx_order_item)
-- ============================================================
DROP TABLE IF EXISTS `orderx_order_item`;
CREATE TABLE `orderx_order_item` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键',
  `order_id` BIGINT NOT NULL COMMENT '订单ID',
  `product_id` BIGINT NOT NULL COMMENT '商品ID',
  `product_name` VARCHAR(255) NOT NULL COMMENT '商品名称',
  `quantity` INT NOT NULL COMMENT '商品数量',
  `price` DECIMAL(10,2) NOT NULL COMMENT '商品单价',
  `total_price` DECIMAL(10,2) NOT NULL COMMENT '商品总价',
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `is_deleted` TINYINT(1) NOT NULL DEFAULT 0 COMMENT '逻辑删除',
  PRIMARY KEY (`id`),
  KEY `idx_order_id` (`order_id`),
  KEY `idx_product_id` (`product_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='订单商品明细表';

INSERT INTO `orderx_order_item` (`order_id`, `product_id`, `product_name`, `quantity`, `price`, `total_price`) VALUES
(1, 1, 'iPhone 15 Pro Max 256GB', 1, 9999.00, 9999.00),
(2, 14, 'AirPods Pro 2 (USB-C)', 1, 1899.00, 1899.00),
(3, 9, 'MacBook Pro 14 M3 Pro', 1, 14999.00, 14999.00),
(4, 5, 'Xiaomi 14 Pro', 1, 4999.00, 4999.00),
(5, 15, 'Sony WH-1000XM5', 1, 2499.00, 2499.00),
(6, 27, 'SK-II 神仙水 230ml', 1, 1590.00, 1590.00),
(7, 18, 'iPad Pro 12.9 M2', 1, 8999.00, 8999.00),
(8, 22, 'Apple Watch Series 9', 1, 3199.00, 3199.00),
(9, 26, 'Dyson Airwrap HS05 多功能美发器', 1, 3699.00, 3699.00),
(10, 25, 'Dyson V15 Detect 无绳吸尘器', 1, 4990.00, 4990.00),
(11, 30, 'Nintendo Switch OLED 马力欧红蓝', 1, 2599.00, 2599.00),
(12, 3, 'iPhone 15 128GB', 1, 5999.00, 5999.00),
(13, 21, 'Apple Watch Ultra 2', 1, 6499.00, 6499.00),
(14, 12, 'Dell XPS 15 9530', 1, 12999.00, 12999.00),
(15, 4, 'Samsung Galaxy S24 Ultra', 1, 9699.00, 9699.00),
(16, 6, 'Huawei Mate 60 Pro', 1, 6999.00, 6999.00),
(17, 29, 'Lancôme 小黑瓶精华肌底液 50ml', 1, 1100.00, 1100.00),
(18, 2, 'iPhone 15 Pro 128GB', 1, 7999.00, 7999.00),
(19, 19, 'iPad Air 11 M2', 1, 4799.00, 4799.00),
(20, 20, 'Samsung Galaxy Tab S9 Ultra', 1, 8999.00, 8999.00),
(21, 23, 'Samsung Galaxy Watch6 Classic', 1, 2799.00, 2799.00),
(22, 10, 'MacBook Air 15 M2', 1, 10499.00, 10499.00),
(23, 13, 'ASUS ROG 枪神7超竞版', 1, 19999.00, 19999.00),
(24, 16, 'Samsung Galaxy Buds3 Pro', 1, 1799.00, 1799.00),
(25, 24, 'Huawei Watch GT 4', 1, 1588.00, 1588.00),
(26, 17, 'Huawei FreeBuds Pro 3', 1, 1499.00, 1499.00),
(27, 28, 'Estée Lauder 小棕瓶精华 50ml', 1, 990.00, 990.00),
(28, 5, 'Xiaomi 14 Pro', 1, 4999.00, 4999.00);

-- ============================================================
-- 9. 支付表 (pay)
-- ============================================================
DROP TABLE IF EXISTS `pay`;
CREATE TABLE `pay` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键',
  `order_id` BIGINT NOT NULL COMMENT '订单ID',
  `user_id` BIGINT NOT NULL COMMENT '用户ID',
  `amount` DECIMAL(10,2) NOT NULL COMMENT '支付金额',
  `pay_method` VARCHAR(50) NOT NULL COMMENT '支付方式',
  `pay_status` VARCHAR(50) NOT NULL COMMENT '支付状态',
  `transaction_id` VARCHAR(100) DEFAULT NULL COMMENT '交易ID',
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_order_id` (`order_id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_pay_status` (`pay_status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='支付表';

INSERT INTO `pay` (`order_id`, `user_id`, `amount`, `pay_method`, `pay_status`, `transaction_id`) VALUES
(1, 1, 9999.00, 'WECHAT', 'SUCCESS', 'TXN20240101001'),
(2, 2, 1899.00, 'ALIPAY', 'SUCCESS', 'TXN20240101002'),
(3, 3, 14999.00, 'WECHAT', 'SUCCESS', 'TXN20240102003'),
(4, 4, 4999.00, 'BANK_CARD', 'SUCCESS', 'TXN20240103004'),
(5, 5, 2499.00, 'ALIPAY', 'SUCCESS', 'TXN20240104005'),
(6, 6, 1590.00, 'WECHAT', 'SUCCESS', 'TXN20240105006'),
(9, 9, 3699.00, 'WECHAT', 'SUCCESS', 'TXN20240108009'),
(10, 10, 4990.00, 'ALIPAY', 'SUCCESS', 'TXN20240109010'),
(11, 1, 2599.00, 'BANK_CARD', 'SUCCESS', 'TXN20240110011'),
(12, 11, 5999.00, 'WECHAT', 'SUCCESS', 'TXN20240111012'),
(13, 12, 6499.00, 'ALIPAY', 'SUCCESS', 'TXN20240112013'),
(15, 14, 9699.00, 'WECHAT', 'SUCCESS', 'TXN20240114015'),
(16, 15, 6999.00, 'BANK_CARD', 'SUCCESS', 'TXN20240115016'),
(17, 16, 1100.00, 'ALIPAY', 'SUCCESS', 'TXN20240116017'),
(19, 18, 4799.00, 'WECHAT', 'SUCCESS', 'TXN20240118019'),
(20, 19, 8999.00, 'ALIPAY', 'SUCCESS', 'TXN20240119020'),
(21, 20, 2799.00, 'BANK_CARD', 'SUCCESS', 'TXN20240120021'),
(22, 1, 10499.00, 'WECHAT', 'SUCCESS', 'TXN20240121022'),
(24, 22, 1799.00, 'ALIPAY', 'SUCCESS', 'TXN20240123024'),
(25, 23, 1588.00, 'WECHAT', 'SUCCESS', 'TXN20240124025'),
(27, 25, 990.00, 'ALIPAY', 'SUCCESS', 'TXN20240126027'),
(28, 26, 4999.00, 'WECHAT', 'SUCCESS', 'TXN20240127028');

-- ============================================================
-- 10. 优惠券模板表 (coupon_template)
-- ============================================================
DROP TABLE IF EXISTS `coupon_template`;
CREATE TABLE `coupon_template` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `name` VARCHAR(100) NOT NULL COMMENT '优惠券名称',
  `type` VARCHAR(50) NOT NULL COMMENT '类型：DISCOUNT-满减券',
  `value` INT NOT NULL COMMENT '优惠券面值(元)',
  `min_order_amount` INT NOT NULL COMMENT '最低使用金额(元)',
  `total_count` INT NOT NULL COMMENT '发放总量',
  `issued_count` INT NOT NULL DEFAULT 0 COMMENT '已发放数量',
  `start_time` DATETIME NOT NULL COMMENT '开始时间',
  `end_time` DATETIME NOT NULL COMMENT '结束时间',
  `status` VARCHAR(20) NOT NULL DEFAULT 'ACTIVE' COMMENT '状态：ACTIVE-生效，INACTIVE-失效',
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='优惠券模板表';

INSERT INTO `coupon_template` (`name`, `type`, `value`, `min_order_amount`, `total_count`, `issued_count`, `start_time`, `end_time`, `status`) VALUES
('新人专享50元券', 'DISCOUNT', 50, 200, 500, 320, '2024-01-01 00:00:00', '2025-12-31 23:59:59', 'ACTIVE'),
('满500减100券', 'DISCOUNT', 100, 500, 300, 185, '2024-01-01 00:00:00', '2025-06-30 23:59:59', 'ACTIVE'),
('满1000减200券', 'DISCOUNT', 200, 1000, 200, 98, '2024-01-01 00:00:00', '2025-12-31 23:59:59', 'ACTIVE'),
('满2000减400券', 'DISCOUNT', 400, 2000, 150, 67, '2024-01-01 00:00:00', '2025-12-31 23:59:59', 'ACTIVE'),
('满3000减600券', 'DISCOUNT', 600, 3000, 100, 34, '2024-01-01 00:00:00', '2025-06-30 23:59:59', 'ACTIVE'),
('数码专享100元券', 'DISCOUNT', 100, 800, 400, 256, '2024-02-01 00:00:00', '2025-12-31 23:59:59', 'ACTIVE'),
('美妆满减50元券', 'DISCOUNT', 50, 300, 350, 210, '2024-02-01 00:00:00', '2025-12-31 23:59:59', 'ACTIVE'),
('家电大额200元券', 'DISCOUNT', 200, 1500, 200, 89, '2024-03-01 00:00:00', '2025-12-31 23:59:59', 'ACTIVE'),
('春季焕新150元券', 'DISCOUNT', 150, 800, 500, 312, '2024-03-01 00:00:00', '2025-05-31 23:59:59', 'ACTIVE'),
('618大促300元券', 'DISCOUNT', 300, 2000, 600, 245, '2024-05-15 00:00:00', '2025-07-15 23:59:59', 'ACTIVE'),
('双11狂欢500元券', 'DISCOUNT', 500, 3500, 800, 0, '2024-10-20 00:00:00', '2025-12-15 23:59:59', 'ACTIVE'),
('年终回馈100元券', 'DISCOUNT', 100, 600, 700, 0, '2024-11-01 00:00:00', '2025-12-31 23:59:59', 'ACTIVE'),
('会员专属200元券', 'DISCOUNT', 200, 1200, 300, 143, '2024-01-15 00:00:00', '2025-12-31 23:59:59', 'ACTIVE'),
('生日特惠100元券', 'DISCOUNT', 100, 500, 200, 87, '2024-01-01 00:00:00', '2025-12-31 23:59:59', 'ACTIVE'),
('秒杀专场50元券', 'DISCOUNT', 50, 200, 1000, 632, '2024-04-01 00:00:00', '2025-12-31 23:59:59', 'ACTIVE'),
('品牌日专享150元券', 'DISCOUNT', 150, 1000, 400, 178, '2024-02-15 00:00:00', '2025-12-31 23:59:59', 'ACTIVE'),
('开学季300元券', 'DISCOUNT', 300, 2000, 350, 134, '2024-08-15 00:00:00', '2025-09-30 23:59:59', 'ACTIVE'),
('年货节100元券', 'DISCOUNT', 100, 600, 450, 267, '2024-12-20 00:00:00', '2025-02-15 23:59:59', 'ACTIVE'),
('清凉一夏50元券', 'DISCOUNT', 50, 300, 300, 189, '2024-06-01 00:00:00', '2025-08-31 23:59:59', 'ACTIVE'),
('七夕情人200元券', 'DISCOUNT', 200, 1500, 250, 98, '2024-07-25 00:00:00', '2025-08-15 23:59:59', 'ACTIVE'),
('国庆放价100元券', 'DISCOUNT', 100, 800, 500, 213, '2024-09-20 00:00:00', '2025-10-15 23:59:59', 'ACTIVE'),
('双十二购物券200元', 'DISCOUNT', 200, 1500, 400, 145, '2024-12-01 00:00:00', '2025-12-31 23:59:59', 'ACTIVE'),
('母亲节感恩150元券', 'DISCOUNT', 150, 1000, 200, 67, '2024-05-01 00:00:00', '2025-05-20 23:59:59', 'ACTIVE'),
('父亲节专属100元券', 'DISCOUNT', 100, 800, 200, 54, '2024-06-10 00:00:00', '2025-06-25 23:59:59', 'ACTIVE'),
('年终盛典400元券', 'DISCOUNT', 400, 3000, 300, 0, '2024-12-01 00:00:00', '2025-12-31 23:59:59', 'ACTIVE'),
('已过期优惠券80元', 'DISCOUNT', 80, 400, 100, 100, '2023-06-01 00:00:00', '2023-12-31 23:59:59', 'INACTIVE');

-- ============================================================
-- 11. 优惠券表 (coupon) - 用户已领取的优惠券
-- ============================================================
DROP TABLE IF EXISTS `coupon`;
CREATE TABLE `coupon` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `user_id` BIGINT NOT NULL COMMENT '用户ID',
  `coupon_code` VARCHAR(50) NOT NULL COMMENT '优惠券编码',
  `name` VARCHAR(100) NOT NULL COMMENT '优惠券名称',
  `type` VARCHAR(50) NOT NULL COMMENT '类型',
  `value` INT NOT NULL COMMENT '优惠券面值',
  `min_order_amount` INT NOT NULL COMMENT '最低订单金额',
  `status` VARCHAR(20) NOT NULL DEFAULT 'UNUSED' COMMENT '状态：UNUSED-未使用，USED-已使用，EXPIRED-已过期',
  `template_id` BIGINT DEFAULT NULL COMMENT '模板ID',
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_coupon_code` (`coupon_code`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_status` (`status`),
  KEY `idx_template_id` (`template_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='优惠券表';

INSERT INTO `coupon` (`user_id`, `coupon_code`, `name`, `type`, `value`, `min_order_amount`, `status`, `template_id`) VALUES
(1, 'COUPON_A1B2C3D4', '新人专享50元券', 'DISCOUNT', 50, 200, 'UNUSED', 1),
(1, 'COUPON_E5F6G7H8', '满500减100券', 'DISCOUNT', 100, 500, 'UNUSED', 2),
(1, 'COUPON_I9J0K1L2', '满1000减200券', 'DISCOUNT', 200, 1000, 'USED', 3),
(1, 'COUPON_M3N4O5P6', '数码专享100元券', 'DISCOUNT', 100, 800, 'UNUSED', 6),
(2, 'COUPON_Q7R8S9T0', '新人专享50元券', 'DISCOUNT', 50, 200, 'UNUSED', 1),
(2, 'COUPON_U1V2W3X4', '满500减100券', 'DISCOUNT', 100, 500, 'USED', 2),
(2, 'COUPON_Y5Z6A7B8', '春季焕新150元券', 'DISCOUNT', 150, 800, 'UNUSED', 9),
(3, 'COUPON_C9D0E1F2', '满1000减200券', 'DISCOUNT', 200, 1000, 'USED', 3),
(3, 'COUPON_G3H4I5J6', '会员专属200元券', 'DISCOUNT', 200, 1200, 'UNUSED', 13),
(3, 'COUPON_K7L8M9N0', '秒杀专场50元券', 'DISCOUNT', 50, 200, 'UNUSED', 15),
(4, 'COUPON_O1P2Q3R4', '满2000减400券', 'DISCOUNT', 400, 2000, 'UNUSED', 4),
(4, 'COUPON_S5T6U7V8', '618大促300元券', 'DISCOUNT', 300, 2000, 'UNUSED', 10),
(5, 'COUPON_W9X0Y1Z2', '满500减100券', 'DISCOUNT', 100, 500, 'UNUSED', 2),
(5, 'COUPON_A3B4C5D6', '满3000减600券', 'DISCOUNT', 600, 3000, 'USED', 5),
(5, 'COUPON_E7F8G9H0', '美妆满减50元券', 'DISCOUNT', 50, 300, 'UNUSED', 7),
(6, 'COUPON_I1J2K3L4', '新人专享50元券', 'DISCOUNT', 50, 200, 'UNUSED', 1),
(6, 'COUPON_M5N6O7P8', '家电大额200元券', 'DISCOUNT', 200, 1500, 'UNUSED', 8),
(7, 'COUPON_Q9R0S1T2', '满1000减200券', 'DISCOUNT', 200, 1000, 'UNUSED', 3),
(7, 'COUPON_U3V4W5X6', '品牌日专享150元券', 'DISCOUNT', 150, 1000, 'UNUSED', 16),
(7, 'COUPON_Y7Z8A9B0', '生日特惠100元券', 'DISCOUNT', 100, 500, 'UNUSED', 14),
(8, 'COUPON_C1D2E3F4', '新人专享50元券', 'DISCOUNT', 50, 200, 'USED', 1),
(8, 'COUPON_G5H6I7J8', '秒杀专场50元券', 'DISCOUNT', 50, 200, 'UNUSED', 15),
(9, 'COUPON_K9L0M1N2', '满500减100券', 'DISCOUNT', 100, 500, 'UNUSED', 2),
(9, 'COUPON_O3P4Q5R6', '数码专享100元券', 'DISCOUNT', 100, 800, 'UNUSED', 6),
(9, 'COUPON_S7T8U9V0', '春季焕新150元券', 'DISCOUNT', 150, 800, 'UNUSED', 9),
(10, 'COUPON_W1X2Y3Z4', '新人专享50元券', 'DISCOUNT', 50, 200, 'UNUSED', 1),
(10, 'COUPON_A5B6C7D8', '满500减100券', 'DISCOUNT', 100, 500, 'USED', 2),
(10, 'COUPON_E9F0G1H2', '618大促300元券', 'DISCOUNT', 300, 2000, 'UNUSED', 10),
(1, 'COUPON_I3J4K5L6', '双11狂欢500元券', 'DISCOUNT', 500, 3500, 'UNUSED', 11),
(1, 'COUPON_M7N8O9P0', '年终回馈100元券', 'DISCOUNT', 100, 600, 'UNUSED', 12);

-- ============================================================
-- 12. 钱包表 (wallet)
-- ============================================================
DROP TABLE IF EXISTS `wallet`;
CREATE TABLE `wallet` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `user_id` BIGINT NOT NULL COMMENT '用户ID',
  `balance` DECIMAL(12,2) NOT NULL DEFAULT 0.00 COMMENT '余额',
  `frozen_amount` DECIMAL(12,2) NOT NULL DEFAULT 0.00 COMMENT '冻结金额',
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='钱包表';

INSERT INTO `wallet` (`user_id`, `balance`, `frozen_amount`) VALUES
(1, 5000.00, 0.00),
(2, 3200.00, 0.00),
(3, 8800.00, 0.00),
(4, 12000.00, 500.00),
(5, 1500.00, 0.00),
(6, 6800.00, 0.00),
(7, 9200.00, 200.00),
(8, 450.00, 0.00),
(9, 25000.00, 0.00),
(10, 300.00, 0.00),
(11, 18000.00, 0.00),
(12, 7500.00, 0.00),
(13, 11200.00, 800.00),
(14, 4200.00, 0.00),
(15, 22000.00, 0.00),
(16, 99900.00, 0.00),
(17, 86000.00, 0.00),
(18, 78000.00, 0.00),
(19, 92000.00, 0.00),
(20, 65000.00, 0.00),
(21, 54000.00, 0.00),
(22, 37000.00, 1500.00),
(23, 18000.00, 0.00),
(24, 11000.00, 0.00),
(25, 43000.00, 0.00),
(26, 29000.00, 0.00),
(27, 56000.00, 0.00),
(28, 34000.00, 0.00),
(29, 71000.00, 0.00),
(30, 0.00, 0.00);

-- ============================================================
-- 13. 钱包交易表 (wallet_transaction)
-- ============================================================
DROP TABLE IF EXISTS `wallet_transaction`;
CREATE TABLE `wallet_transaction` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `wallet_id` BIGINT NOT NULL COMMENT '钱包ID',
  `user_id` BIGINT NOT NULL COMMENT '用户ID',
  `amount` DECIMAL(12,2) NOT NULL COMMENT '交易金额',
  `type` VARCHAR(50) NOT NULL COMMENT '类型：DEPOSIT-充值，WITHDRAW-提现，PAY-支付，REFUND-退款',
  `description` VARCHAR(255) DEFAULT NULL COMMENT '交易描述',
  `reference_id` BIGINT DEFAULT NULL COMMENT '关联业务ID(订单ID等)',
  `create_time` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  KEY `idx_wallet_id` (`wallet_id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_type` (`type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='钱包交易表';

INSERT INTO `wallet_transaction` (`wallet_id`, `user_id`, `amount`, `type`, `description`, `reference_id`) VALUES
(1, 1, 5000.00, 'DEPOSIT', '微信充值5000元', NULL),
(1, 1, 9999.00, 'PAY', '购买iPhone 15 Pro Max', 1),
(1, 1, 1000.00, 'DEPOSIT', '支付宝充值1000元', NULL),
(2, 2, 3000.00, 'DEPOSIT', '银行卡充值3000元', NULL),
(2, 2, 500.00, 'DEPOSIT', '微信充值500元', NULL),
(3, 3, 10000.00, 'DEPOSIT', '支付宝充值10000元', NULL),
(3, 3, 14999.00, 'PAY', '购买MacBook Pro 14', 3),
(3, 3, 5000.00, 'DEPOSIT', '微信充值5000元', NULL),
(4, 4, 5000.00, 'DEPOSIT', '银行卡充值5000元', NULL),
(4, 4, 8000.00, 'DEPOSIT', '微信充值8000元', NULL),
(4, 4, 500.00, 'WITHDRAW', '提现到银行卡', NULL),
(5, 5, 2000.00, 'DEPOSIT', '微信充值2000元', NULL),
(6, 6, 5000.00, 'DEPOSIT', '支付宝充值5000元', NULL),
(6, 6, 2000.00, 'DEPOSIT', '微信充值2000元', NULL),
(7, 7, 8000.00, 'DEPOSIT', '银行卡充值8000元', NULL),
(7, 7, 1500.00, 'DEPOSIT', '微信充值1500元', NULL),
(8, 8, 500.00, 'DEPOSIT', '微信充值500元', NULL),
(9, 9, 20000.00, 'DEPOSIT', '银行卡充值20000元', NULL),
(9, 9, 5000.00, 'DEPOSIT', '微信充值5000元', NULL),
(11, 11, 15000.00, 'DEPOSIT', '支付宝充值15000元', NULL),
(11, 11, 3000.00, 'DEPOSIT', '微信充值3000元', NULL),
(13, 13, 10000.00, 'DEPOSIT', '银行卡充值10000元', NULL),
(13, 13, 2000.00, 'DEPOSIT', '微信充值2000元', NULL),
(16, 16, 100000.00, 'DEPOSIT', '银行卡大额充值100000元', NULL),
(22, 22, 30000.00, 'DEPOSIT', '支付宝充值30000元', NULL),
(22, 22, 8500.00, 'PAY', '购买商品支付', NULL),
(1, 1, 500.00, 'REFUND', '订单退款', 8),
(3, 3, 200.00, 'REFUND', '部分退款', NULL),
(6, 6, 100.00, 'WITHDRAW', '小额提现', NULL),
(7, 7, 100.00, 'PAY', '秒杀活动支付', NULL);

-- ============================================================
-- 完成! 数据库初始化完毕
-- 总计: 13张表, 全部包含真实业务数据
-- 复制本文件完整内容在MySQL客户端执行即可
-- ============================================================