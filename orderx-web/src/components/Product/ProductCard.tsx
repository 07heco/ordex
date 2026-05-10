import React from 'react';
import { Card, Button, message } from 'antd';
import { ShoppingCartOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import type { Product, FlashSaleProduct } from '../../types';
import { useCartStore } from '../../store/cartStore';

interface ProductCardProps {
  product: Product | FlashSaleProduct;
  isFlashSale?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, isFlashSale = false }) => {
  const navigate = useNavigate();
  const addItem = useCartStore((state) => state.addItem);

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.stock <= 0) {
      message.warning('商品已售罄');
      return;
    }
    addItem(product as Product, 1);
    message.success('已添加到购物车');
  };

  const formatPrice = (price: number) => {
    return `¥${price.toFixed(2)}`;
  };

  const isFlashSaleProduct = isFlashSale || 'flashSalePrice' in product;

  return (
    <Card
      hoverable
      className="h-full border-0 shadow-sm hover:shadow-md transition-shadow duration-300 rounded-xl overflow-hidden"
      cover={
        <div
          className="h-48 overflow-hidden cursor-pointer relative"
          onClick={handleCardClick}
        >
          <img
            alt={product.productName}
            src={product.imageUrl || 'https://via.placeholder.com/400x300?text=Product'}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = 'https://via.placeholder.com/400x300?text=Product';
            }}
          />
          {isFlashSaleProduct && (
            <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
              秒杀
            </div>
          )}
          {product.stock <= 0 && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <div className="bg-white text-red-500 px-4 py-2 rounded-full font-bold">已售罄</div>
            </div>
          )}
        </div>
      }
      onClick={handleCardClick}
      bodyStyle={{ padding: '16px' }}
    >
      <div className="flex flex-col h-full">
        <h3
          className="text-base font-semibold text-gray-800 mb-2 truncate"
          title={product.productName}
        >
          {product.productName || '商品名称'}
        </h3>
        {!isFlashSaleProduct && (
          <p
            className="text-sm text-gray-500 mb-3 line-clamp-2 flex-1"
            title={(product as Product).description}
          >
            {(product as Product).description || '暂无描述'}
          </p>
        )}
        <div className="flex items-center justify-between mt-auto">
          {isFlashSaleProduct ? (
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-red-500">
                  {formatPrice((product as FlashSaleProduct).flashSalePrice || 0)}
                </span>
                <span className="text-sm text-gray-400 line-through">
                  {formatPrice((product as FlashSaleProduct).originalPrice || 0)}
                </span>
              </div>
              <div className="text-xs text-gray-500 mt-1">
                已售 {(product as FlashSaleProduct).sold || 0}件
              </div>
            </div>
          ) : (
            <span className="text-lg font-bold text-red-500">
              {formatPrice((product as Product).price || 0)}
            </span>
          )}
          <Button
            type="primary"
            size="small"
            icon={<ShoppingCartOutlined />}
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
            className="bg-blue-500 hover:bg-blue-600"
          >
            加入购物车
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default ProductCard;
