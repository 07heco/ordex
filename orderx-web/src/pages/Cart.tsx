import React, { useState } from 'react';
import {
  Checkbox,
  Button,
  InputNumber,
  Image,
  Space,
  Popconfirm,
  Divider,
  Card,
  Typography,
  Tag,
  Tooltip,
  Empty
} from 'antd';
import type { CheckboxChangeEvent } from 'antd/es/checkbox';
import {
  DeleteOutlined,
  ShoppingCartOutlined,
  GiftOutlined,
  TagOutlined,
  MinusCircleOutlined,
  PlusCircleOutlined
} from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import MainLayout from '../components/Layout/MainLayout';
import EmptyState from '../components/Common/EmptyState';
import { useCartStore } from '../store/cartStore';
import { useUserStore } from '../store/userStore';
import { showSuccess, showError } from '../components/Common/Toast';
import type { CartItem } from '../types';

const { Title, Text } = Typography;

const recommendProducts = [
  {
    id: 1,
    name: 'iPhone 15 Pro',
    price: 7999,
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=200&h=200&fit=crop',
  },
  {
    id: 2,
    name: 'AirPods Pro',
    price: 1899,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop',
  },
  {
    id: 3,
    name: 'MacBook Air',
    price: 10499,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=200&h=200&fit=crop',
  },
  {
    id: 4,
    name: 'iPad Pro',
    price: 8999,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=200&h=200&fit=crop',
  }
];

const Cart: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useUserStore();
  const {
    items,
    removeItem,
    updateQuantity,
    toggleSelect,
    toggleSelectAll,
    removeSelected,
    getSelectedTotalPrice,
    getSelectedQuantity,
    isAllSelected,
  } = useCartStore();

  const [loading, setLoading] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [discount, setDiscount] = useState(0);

  const handleSelectAll = (e: CheckboxChangeEvent) => {
    toggleSelectAll(e.target.checked);
  };

  const handleQuantityChange = (productId: number, quantity: number | null) => {
    if (quantity !== null) {
      updateQuantity(productId, quantity);
    }
  };

  const handleRemoveItem = (productId: number) => {
    removeItem(productId);
    showSuccess('商品已移除');
  };

  const handleRemoveSelected = () => {
    const selectedCount = getSelectedQuantity();
    if (selectedCount === 0) {
      showError('请先选择要删除的商品');
      return;
    }
    removeSelected();
    showSuccess('已删除选中商品');
  };

  const handleApplyCoupon = () => {
    if (!couponCode.trim()) {
      showError('请输入优惠券码');
      return;
    }
    setDiscount(100);
    setCouponApplied(true);
    showSuccess('优惠券使用成功！');
  };

  const handleCheckout = () => {
    if (!user) {
      showError('请先登录');
      navigate('/login');
      return;
    }

    const selectedItems = items.filter((item) => item.selected);
    if (selectedItems.length === 0) {
      showError('请选择要结算的商品');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // 跳转到订单结算页面
      navigate('/checkout');
    }, 800);
  };

  const formatPrice = (price: number) => {
    return `¥${price.toFixed(2)}`;
  };

  const selectedTotalPrice = getSelectedTotalPrice();
  const selectedQuantity = getSelectedQuantity();
  const allSelected = isAllSelected();
  const finalPrice = Math.max(0, selectedTotalPrice - discount);

  const CartItemComponent: React.FC<{ item: CartItem }> = ({ item }) => (
    <Card
      className="mb-4 border-0 shadow-sm hover:shadow-md transition-shadow duration-300 rounded-xl overflow-hidden"
      bodyStyle={{ padding: '0' }}
    >
      <div className="flex items-center p-5">
        <Checkbox
          checked={item.selected}
          onChange={() => toggleSelect(item.productId)}
          className="mr-5"
        />
        <div className="flex flex-1 items-center gap-5">
          <div className="w-24 h-24 flex-shrink-0 relative group cursor-pointer">
            <Image
              src={item.product.imageUrl || '/placeholder.png'}
              alt={item.product.productName}
              className="w-full h-full object-cover rounded-xl transition-transform duration-300 group-hover:scale-105"
              fallback="/placeholder.png"
              preview={false}
            />
            {item.product.isNew && (
              <Tag color="blue" className="absolute top-2 left-2 text-xs font-medium">新品</Tag>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <Link
              to={`/product/${item.productId}`}
              className="text-lg font-semibold text-gray-800 truncate cursor-pointer hover:text-blue-600 transition-colors block mb-2"
            >
              {item.product.productName}
            </Link>
            <div className="flex items-center gap-3 mb-3">
              {item.product.brand && (
                <Tag color="purple" className="text-xs">{item.product.brand}</Tag>
              )}
              {item.product.category && (
                <Tag color="cyan" className="text-xs">{item.product.category}</Tag>
              )}
            </div>
            <div className="text-red-600 font-bold text-xl mb-3">
              {formatPrice(item.product.price)}
              {item.product.originalPrice && (
                <span className="text-gray-400 text-sm line-through ml-2 font-normal">
                  {formatPrice(item.product.originalPrice)}
                </span>
              )}
            </div>
          </div>
          <div className="flex flex-col items-end gap-4">
            <div className="flex items-center">
              <Tooltip title="减少数量">
                <Button
                  type="text"
                  icon={<MinusCircleOutlined className="text-gray-400 hover:text-gray-600" />}
                  disabled={item.quantity <= 1}
                  onClick={() => handleQuantityChange(item.productId, item.quantity - 1)}
                />
              </Tooltip>
              <InputNumber
                min={1}
                max={item.product.stock}
                value={item.quantity}
                onChange={(value) => handleQuantityChange(item.productId, value)}
                className="w-24 mx-2"
                size="large"
              />
              <Tooltip title="增加数量">
                <Button
                  type="text"
                  icon={<PlusCircleOutlined className="text-gray-400 hover:text-gray-600" />}
                  disabled={item.quantity >= item.product.stock}
                  onClick={() => handleQuantityChange(item.productId, item.quantity + 1)}
                />
              </Tooltip>
            </div>
            {item.quantity >= item.product.stock && (
              <Tag color="orange" className="text-xs">库存仅剩{item.product.stock}件</Tag>
            )}
          </div>
          <div className="text-right min-w-[120px] ml-6">
            <div className="text-xl font-extrabold text-red-600 mb-4">
              {formatPrice(item.product.price * item.quantity)}
            </div>
            <Popconfirm
              title="确定要删除该商品吗？"
              description="删除后无法恢复"
              onConfirm={() => handleRemoveItem(item.productId)}
              okText="确定"
              cancelText="取消"
              okButtonProps={{ danger: true }}
            >
              <Tooltip title="删除商品">
                <Button
                  type="text"
                  danger
                  icon={<DeleteOutlined />}
                  className="flex items-center justify-center w-full"
                />
              </Tooltip>
            </Popconfirm>
          </div>
        </div>
      </div>
    </Card>
  );

  if (items.length === 0) {
    return (
      <MainLayout>
        <div className="bg-gray-50 min-h-screen py-8">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="shadow-lg rounded-2xl border-0 mb-6" bodyStyle={{ padding: '32px' }}>
              <div className="text-center">
                <Title level={3} className="!mb-2 !text-gray-800 flex items-center justify-center gap-2">
                  <ShoppingCartOutlined className="text-3xl" />
                  我的购物车
                </Title>
                <Text type="secondary">
                  精心挑选您喜欢的商品
                </Text>
              </div>
            </Card>

            <EmptyState
              description="购物车是空的"
              actionText="去逛逛"
              onAction={() => navigate('/')}
              image={Empty.PRESENTED_IMAGE_SIMPLE}
            />

            <Card className="shadow-lg rounded-2xl border-0 mt-8" bodyStyle={{ padding: '28px' }}>
              <div className="flex items-center justify-between mb-6">
                <Title level={4} className="!mb-0 !text-gray-800">
                  猜你喜欢
                </Title>
                <Link to="/" className="text-blue-600 hover:text-blue-700 font-medium">
                  更多
                </Link>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {recommendProducts.map((product) => (
                  <Card
                    key={product.id}
                    hoverable
                    className="border-0 shadow-sm hover:shadow-md transition-all duration-300"
                    cover={
                      <img
                        alt={product.name}
                        src={product.image}
                        className="h-40 object-cover"
                      />
                    }
                    onClick={() => navigate('/')}
                  >
                    <div className="text-center">
                      <div className="font-medium text-gray-800 truncate mb-2">
                        {product.name}
                      </div>
                      <div className="text-red-600 font-bold">
                        {formatPrice(product.price)}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="bg-gray-50 min-h-screen py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          <Card className="shadow-lg rounded-2xl border-0 mb-6" bodyStyle={{ padding: '32px' }}>
            <div className="flex items-center justify-between">
              <div>
                <Title level={3} className="!mb-1 !text-gray-800 flex items-center gap-2">
                  <ShoppingCartOutlined className="text-2xl" />
                  我的购物车
                </Title>
                <Text type="secondary">
                  共 {items.length} 种商品
                </Text>
              </div>
              <Tag color="blue" className="px-4 py-1 rounded-lg">
                {selectedQuantity} 件已选择
              </Tag>
            </div>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card className="shadow-lg rounded-2xl border-0 mb-6" bodyStyle={{ padding: '24px' }}>
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                  <div className="flex items-center gap-4">
                    <Checkbox
                      checked={allSelected}
                      onChange={handleSelectAll}
                      className="font-semibold text-gray-700"
                    >
                      全选
                    </Checkbox>
                    <Divider type="vertical" />
                    <Text type="secondary" className="text-sm">
                      已选择 <span className="text-blue-600 font-semibold">{selectedQuantity}</span> 件商品
                    </Text>
                  </div>
                  <Space>
                    <Popconfirm
                      title="确定要删除选中的商品吗？"
                      description="删除后无法恢复"
                      onConfirm={handleRemoveSelected}
                      okText="确定"
                      cancelText="取消"
                      okButtonProps={{ danger: true }}
                    >
                      <Button danger icon={<DeleteOutlined />} size="large">
                        删除选中
                      </Button>
                    </Popconfirm>
                  </Space>
                </div>

                {items.map((item) => (
                  <CartItemComponent key={item.productId} item={item} />
                ))}
              </Card>

              <Card className="shadow-lg rounded-2xl border-0" bodyStyle={{ padding: '24px' }}>
                <div className="flex items-center gap-3 mb-4">
                  <GiftOutlined className="text-orange-500 text-xl" />
                  <Title level={5} className="!mb-0 !text-gray-800">
                    优惠券
                  </Title>
                </div>
                {!couponApplied ? (
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="请输入优惠券码"
                      className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
                    />
                    <Button
                      type="primary"
                      onClick={handleApplyCoupon}
                      className="h-12 px-6 rounded-xl"
                    >
                      使用优惠券
                    </Button>
                  </div>
                ) : (
                  <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <TagOutlined className="text-green-500 text-xl" />
                      <div>
                        <div className="font-semibold text-green-700">优惠券使用成功</div>
                        <div className="text-sm text-green-600">已优惠 ¥{discount}</div>
                      </div>
                    </div>
                    <Button
                      type="text"
                      onClick={() => { setCouponApplied(false); setDiscount(0); setCouponCode(''); }}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      更换
                    </Button>
                  </div>
                )}
              </Card>
            </div>

            <div className="lg:col-span-1">
              <Card
                className="shadow-lg rounded-2xl border-0 sticky top-8"
                bodyStyle={{ padding: '28px' }}
              >
                <Title level={4} className="!mb-6 !text-gray-800 border-b border-gray-100 pb-4">
                  订单摘要
                </Title>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center">
                    <Text type="secondary" className="text-base">
                      商品金额
                    </Text>
                    <Text className="text-gray-800 font-medium">
                      {formatPrice(selectedTotalPrice)}
                    </Text>
                  </div>
                  <div className="flex justify-between items-center">
                    <Text type="secondary" className="text-base">
                      运费
                    </Text>
                    <Text className="text-gray-800 font-medium">
                      免运费
                    </Text>
                  </div>
                  {couponApplied && (
                    <div className="flex justify-between items-center text-green-600">
                      <Text className="text-base">
                        优惠券优惠
                      </Text>
                      <Text className="font-medium">
                        -{formatPrice(discount)}
                      </Text>
                    </div>
                  )}
                  <Divider className="my-4" />
                  <div className="flex justify-between items-center">
                    <Text className="text-gray-800 font-semibold text-lg">
                      应付金额
                    </Text>
                    <Text className="text-red-600 font-extrabold text-2xl">
                      {formatPrice(finalPrice)}
                    </Text>
                  </div>
                </div>

                <Button
                  type="primary"
                  size="large"
                  onClick={handleCheckout}
                  loading={loading}
                  disabled={selectedQuantity === 0}
                  className="w-full h-14 text-lg font-semibold rounded-xl shadow-lg"
                >
                  去结算
                </Button>

                <div className="mt-4 text-center">
                  <Text type="secondary" className="text-xs">
                    支持多种支付方式，安全便捷
                  </Text>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Cart;
