-- 库存校验Lua脚本
-- 功能：检查库存是否充足，支持热点Key分片
-- 参数：
-- KEYS[1]: 库存Key前缀
-- ARGV[1]: 商品ID
-- ARGV[2]: 购买数量
-- ARGV[3]: 分片数量

local stockKeyPrefix = KEYS[1]
local productId = ARGV[1]
local buyQuantity = tonumber(ARGV[2])
local shardCount = tonumber(ARGV[3])

-- 计算分片索引
local shardIndex = tonumber(productId) % shardCount + 1
local stockKey = stockKeyPrefix .. ":" .. productId .. ":" .. shardIndex

-- 获取当前库存
local currentStock = tonumber(redis.call('get', stockKey) or '0')

-- 检查库存是否充足
if currentStock >= buyQuantity then
    -- 库存充足，返回1
    return 1
else
    -- 库存不足，返回0
    return 0
end