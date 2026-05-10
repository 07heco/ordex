import React from 'react';
import { Checkbox, Button, InputNumber, Image, Popconfirm } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import type { CartItem as CartItemType } from '../../types';

interface CartItemProps {
  item: CartItemType;
  onToggleSelect: (productId: number) => void;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
}

const CartItem: React.FC<CartItemProps> = ({
  item,
  onToggleSelect,
  onUpdateQuantity,
  onRemove,
}) => {
  const navigate = useNavigate();

  const formatPrice = (price: number) => {
    return `¥${price.toFixed(2)}`;
  };

  const handleQuantityChange = (value: number | null) => {
    if (value !== null && value > 0) {
      onUpdateQuantity(item.productId, value);
    }
  };

  const handleProductClick = () => {
    navigate(`/product/${item.productId}`);
  };

  return (
    <div className="flex items-center p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors">
      <Checkbox
        checked={item.selected}
        onChange={() => onToggleSelect(item.productId)}
        className="mr-4"
      />
      
      <div className="flex flex-1 items-center gap-4">
        <div 
          className="w-20 h-20 flex-shrink-0 cursor-pointer"
          onClick={handleProductClick}
        >
          <Image
            src={item.product.imageUrl || '/placeholder.png'}
            alt={item.product.productName}
            className="w-full h-full object-cover rounded"
            fallback="/placeholder.png"
            preview={false}
          />
        </div>

        <div className="flex-1 min-w-0">
          <h3
            className="text-base font-medium text-gray-800 truncate cursor-pointer hover:text-blue-600"
            onClick={handleProductClick}
          >
            {item.product.productName}
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            {item.product.brand && `品牌: ${item.product.brand}`}
            {item.product.category && ` | 分类: ${item.product.category}`}
          </p>
          <div className="text-red-500 font-medium mt-1">
            {formatPrice(item.product.price)}
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center">
            <span className="text-gray-500 mr-2 hidden sm:inline">数量:</span>
            <InputNumber
              min={1}
              max={item.product.stock}
              value={item.quantity}
              onChange={handleQuantityChange}
              className="w-24"
            />
            {item.quantity >= item.product.stock && (
              <span className="text-xs text-orange-500 ml-2 hidden sm:inline">
                库存不足
              </span>
            )}
          </div>
          
          <div className="text-right min-w-[100px]">
            <div className="text-lg font-bold text-red-500">
              {formatPrice(item.product.price * item.quantity)}
            </div>
          </div>

          <Popconfirm
            title="确定要删除该商品吗？"
            onConfirm={() => onRemove(item.productId)}
            okText="确定"
            cancelText="取消"
          >
            <Button
              type="text"
              danger
              icon={<DeleteOutlined />}
              className="flex items-center"
            >
              <span className="hidden sm:inline">删除</span>
            </Button>
          </Popconfirm>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
