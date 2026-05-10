import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  Form,
  Input,
  Button,
  Radio,
  Space,
  Divider,
  Typography,
  Tag,
  Spin
} from 'antd';
import {
  UserOutlined,
  PhoneOutlined,
  ClockCircleOutlined,
  GiftOutlined,
  CreditCardOutlined
} from '@ant-design/icons';
import MainLayout from '../components/Layout/MainLayout';
import { useCartStore } from '../store/cartStore';
import { useUserStore } from '../store/userStore';
import { showSuccess, showError } from '../components/Common/Toast';
import { createOrder } from '../api/order';
import { walletApi } from '../api/wallet';
import { useQuery } from '@tanstack/react-query';

const { Title, Text } = Typography;

const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useUserStore();
  const {
    items,
    getSelectedTotalPrice,
    clearCart
  } = useCartStore();

  const [form] = Form.useForm();
  const [countdown, setCountdown] = useState(30 * 60); // 30分钟倒计时
  const [couponList] = useState([
    { id: 1, name: '新人专享券', amount: 100, minSpend: 500, type: 'cash', status: 'available' },
    { id: 2, name: '限时折扣券', amount: 20, minSpend: 1000, type: 'cash', status: 'available' },
    { id: 3, name: '满减券', amount: 50, minSpend: 800, type: 'cash', status: 'available' }
  ]);
  const [selectedCoupon, setSelectedCoupon] = useState<number | null>(null);
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<'balance' | 'alipay' | 'wechat'>('balance');

  // 获取钱包余额
  const { data: walletInfo, isLoading: walletLoading } = useQuery({
    queryKey: ['wallet', user?.id],
    queryFn: async () => {
      if (!user?.id) return null;
      const response = await walletApi.getWallet(user.id);
      return response.data.data;
    },
    enabled: !!user?.id,
  });

  const balance = walletInfo?.balance || 0;

  const selectedItems = items.filter((item) => item.selected);
  const selectedTotalPrice = getSelectedTotalPrice();

  useEffect(() => {
    if (countdown <= 0) {
      showError('结算超时，请重新下单');
      navigate('/cart');
      return;
    }

    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [countdown, navigate]);

  useEffect(() => {
    if (selectedCoupon) {
      const coupon = couponList.find(c => c.id === selectedCoupon);
      if (coupon && selectedTotalPrice >= coupon.minSpend) {
        setDiscount(coupon.amount);
      } else {
        setDiscount(0);
        showError('优惠券使用条件不满足');
      }
    } else {
      setDiscount(0);
    }
  }, [selectedCoupon, selectedTotalPrice, couponList]);

  const formatCountdown = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatPrice = (price: number) => {
    return `¥${price.toFixed(2)}`;
  };

  const handleSubmit = async (values: any) => {
    try {
      await form.validateFields();
      
      // 准备订单数据
      const orderData = {
        userId: user?.id || 1,
        receiver: values.receiver,
        phone: values.phone,
        address: values.address,
        remark: values.remark,
        orderItems: selectedItems.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.product.price
        })),
        totalAmount: selectedTotalPrice
      };
      
      // 调用创建订单API
      const response = await createOrder(orderData);
      const orderId = response.data.data.id;
      
      // 清空购物车
      clearCart();
      
      showSuccess('订单创建成功');
      navigate(`/pay/${orderId}`);
    } catch (error) {
      console.error('创建订单失败:', error);
      showError('创建订单失败，请稍后重试');
    }
  };

  if (selectedItems.length === 0) {
    return (
      <MainLayout>
        <div className="max-w-6xl mx-auto py-8">
          <Card>
            <div className="text-center py-8">
              <Title level={4} type="danger">请先选择要结算的商品</Title>
              <Button type="primary" onClick={() => navigate('/cart')}>
                返回购物车
              </Button>
            </div>
          </Card>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="bg-gray-50 min-h-screen py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="shadow-lg rounded-2xl border-0 mb-6" bodyStyle={{ padding: '32px' }}>
            <div className="flex items-center justify-between mb-6">
              <Title level={3} className="!mb-0 !text-gray-800">订单结算</Title>
              <Tag color="orange" icon={<ClockCircleOutlined />} className="text-lg px-4 py-2">
                剩余时间：{formatCountdown(countdown)}
              </Tag>
            </div>
            <Divider />
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card className="shadow-lg rounded-2xl border-0 mb-6" bodyStyle={{ padding: '24px' }}>
                <Title level={4} className="!mb-6 !text-gray-800">收货信息</Title>
                
                <Form
                  form={form}
                  layout="vertical"
                  onFinish={handleSubmit}
                >
                  <Form.Item
                    name="receiver"
                    label="收货人"
                    rules={[{ required: true, message: '请输入收货人姓名' }]}
                  >
                    <Input prefix={<UserOutlined />} placeholder="请输入收货人姓名" />
                  </Form.Item>
                  
                  <Form.Item
                    name="phone"
                    label="联系电话"
                    rules={[{ required: true, message: '请输入联系电话' }]}
                  >
                    <Input prefix={<PhoneOutlined />} placeholder="请输入联系电话" />
                  </Form.Item>
                  
                  <Form.Item
                    name="address"
                    label="收货地址"
                    rules={[{ required: true, message: '请输入收货地址' }]}
                  >
                    <Input.TextArea
                      placeholder="请输入详细收货地址"
                      rows={3}
                    />
                  </Form.Item>
                  
                  <Form.Item
                    name="remark"
                    label="订单备注"
                  >
                    <Input.TextArea
                      placeholder="请输入订单备注（选填）"
                      rows={2}
                    />
                  </Form.Item>
                </Form>
              </Card>

              <Card className="shadow-lg rounded-2xl border-0 mb-6" bodyStyle={{ padding: '24px' }}>
                <div className="flex items-center gap-3 mb-4">
                  <GiftOutlined className="text-orange-500 text-xl" />
                  <Title level={4} className="!mb-0 !text-gray-800">选择优惠券</Title>
                </div>
                
                <div className="space-y-4">
                  {couponList.map((coupon) => (
                    <div
                      key={coupon.id}
                      className={`border rounded-lg p-4 cursor-pointer transition-all ${selectedCoupon === coupon.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-300'}`}
                      onClick={() => setSelectedCoupon(coupon.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-semibold text-gray-800">{coupon.name}</div>
                          <div className="text-sm text-gray-500">
                            满{formatPrice(coupon.minSpend)}可用
                          </div>
                        </div>
                        <div className="text-red-600 font-bold text-xl">
                          -¥{coupon.amount}
                        </div>
                      </div>
                    </div>
                  ))}
                  {selectedCoupon === null && (
                    <div className="text-center py-4 text-gray-500">
                      未选择优惠券
                    </div>
                  )}
                </div>
              </Card>

              <Card className="shadow-lg rounded-2xl border-0 mb-6" bodyStyle={{ padding: '24px' }}>
                <div className="flex items-center gap-3 mb-4">
                  <CreditCardOutlined className="text-blue-500 text-xl" />
                  <Title level={4} className="!mb-0 !text-gray-800">选择支付方式</Title>
                </div>
                
                <Radio.Group
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value as any)}
                  className="w-full"
                >
                  <Space direction="vertical" className="w-full" size="middle">
                    <Radio.Button
                      value="balance"
                      className="w-full h-16 flex items-center px-4"
                    >
                      <div className="flex items-center">
                        <span className="text-green-600 font-semibold mr-3">余额支付</span>
                        {walletLoading ? (
                          <span className="text-sm text-gray-500">
                            <Spin size="small" />
                            加载中...
                          </span>
                        ) : (
                          <span className="text-sm text-gray-500">
                            可用余额：{formatPrice(balance)}
                          </span>
                        )}
                      </div>
                    </Radio.Button>
                    <Radio.Button
                      value="alipay"
                      className="w-full h-16 flex items-center px-4"
                    >
                      <div className="flex items-center">
                        <span className="text-blue-600 font-semibold mr-3">支付宝</span>
                      </div>
                    </Radio.Button>
                    <Radio.Button
                      value="wechat"
                      className="w-full h-16 flex items-center px-4"
                    >
                      <div className="flex items-center">
                        <span className="text-green-600 font-semibold mr-3">微信支付</span>
                      </div>
                    </Radio.Button>
                  </Space>
                </Radio.Group>
              </Card>

              <Card className="shadow-lg rounded-2xl border-0 mb-6" bodyStyle={{ padding: '24px' }}>
                <Title level={4} className="!mb-4 !text-gray-800">商品信息</Title>
                
                <div className="space-y-4">
                  {selectedItems.map((item) => (
                    <div key={item.productId} className="flex items-center justify-between py-3 border-b border-gray-100">
                      <div className="flex items-center gap-4">
                        <img
                          src={item.product.imageUrl || '/placeholder.png'}
                          alt={item.product.productName}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div>
                          <div className="font-medium text-gray-800">
                            {item.product.productName}
                          </div>
                          <div className="text-sm text-gray-500">
                            数量：{item.quantity}
                          </div>
                        </div>
                      </div>
                      <div className="text-gray-800 font-semibold">
                        {formatPrice(item.product.price * item.quantity)}
                      </div>
                    </div>
                  ))}
                </div>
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
                  {discount > 0 && (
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
                      {formatPrice(Math.max(0, selectedTotalPrice - discount))}
                    </Text>
                  </div>
                </div>

                <Button
                  type="primary"
                  size="large"
                  onClick={() => form.submit()}
                  className="w-full h-14 text-lg font-semibold rounded-xl shadow-lg"
                >
                  确认结算
                </Button>

                <div className="mt-4 text-center">
                  <Text type="secondary" className="text-xs">
                    提交订单后，系统将为您预留商品30分钟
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

export default Checkout;