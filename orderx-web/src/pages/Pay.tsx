import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Button, Radio, Space, Divider, Spin, Typography, Tag } from 'antd';
import { AlipayCircleOutlined, WechatOutlined, CreditCardOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { useQuery, useMutation } from '@tanstack/react-query';
import MainLayout from '../components/Layout/MainLayout';
import { getOrderById, payOrder } from '../api/order';
import { showSuccess, showError, showLoading } from '../components/Common/Toast';
import type { Order } from '../types';

const { Title, Text } = Typography;

type PaymentMethod = 'alipay' | 'wechat' | 'bank';

const Pay: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('alipay');
  const [countdown, setCountdown] = useState(15 * 60);

  const { data: order, isLoading, error } = useQuery<Order>({
    queryKey: ['order', orderId],
    queryFn: async () => {
      const response = await getOrderById(Number(orderId));
      return response.data.data;
    },
    enabled: !!orderId,
  });

  const payMutation = useMutation({
    mutationFn: () => payOrder(Number(orderId), paymentMethod),
    onMutate: () => {
      showLoading('支付处理中...');
    },
    onSuccess: () => {
      showSuccess('支付成功');
      navigate(`/pay/result/${orderId}?status=success`);
    },
    onError: (err: Error) => {
      showError(err.message || '支付失败，请重试');
    },
  });

  useEffect(() => {
    if (countdown <= 0) {
      showError('支付超时，请重新下单');
      navigate('/cart');
      return;
    }

    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [countdown, navigate]);

  useEffect(() => {
    if (order && order.orderStatus !== 0) {
      navigate(`/pay/result/${orderId}?status=already_paid`);
    }
  }, [order, orderId, navigate]);

  const formatCountdown = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatPrice = (price: number) => {
    return `¥${price.toFixed(2)}`;
  };

  const handlePay = () => {
    payMutation.mutate();
  };

  const getPaymentMethodLabel = (method: PaymentMethod) => {
    const labels: Record<PaymentMethod, string> = {
      alipay: '支付宝',
      wechat: '微信支付',
      bank: '银行卡',
    };
    return labels[method];
  };

  if (isLoading) {
    return (
      <MainLayout>
        <div className="flex justify-center items-center min-h-[400px]">
          <Spin size="large" />
        </div>
      </MainLayout>
    );
  }

  if (error || !order) {
    return (
      <MainLayout>
        <div className="max-w-2xl mx-auto py-8">
          <Card>
            <div className="text-center py-8">
              <Title level={4} type="danger">订单不存在或加载失败</Title>
              <Button type="primary" onClick={() => navigate('/order')}>
                返回订单列表
              </Button>
            </div>
          </Card>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto py-8">
        <Card className="mb-4">
          <div className="flex items-center justify-between mb-4">
            <Title level={4} className="!mb-0">订单支付</Title>
            <Tag color="orange" icon={<ClockCircleOutlined />}>
              剩余时间：{formatCountdown(countdown)}
            </Tag>
          </div>
          <Divider />
          
          <div className="mb-6">
            <Text type="secondary">订单号：</Text>
            <Text strong>{order.orderNo}</Text>
          </div>

          <div className="mb-6">
            <Title level={5}>订单商品</Title>
            <div className="bg-gray-50 rounded-lg p-4">
              {order.orderItems?.map((item) => (
                <div key={item.id} className="flex justify-between items-center py-2">
                  <div className="flex-1">
                    <Text>{item.productName}</Text>
                    <Text type="secondary" className="ml-2">x{item.quantity}</Text>
                  </div>
                  <Text strong>{formatPrice(item.totalPrice)}</Text>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <div className="flex justify-between items-center py-2">
              <Text>收货人：{order.receiver}</Text>
            </div>
            <div className="flex justify-between items-center py-2">
              <Text>联系电话：{order.phone}</Text>
            </div>
            <div className="flex justify-between items-center py-2">
              <Text>收货地址：{order.address}</Text>
            </div>
          </div>

          <Divider />

          <div className="flex justify-between items-center">
            <Text strong className="text-lg">应付金额：</Text>
            <Text strong className="text-2xl text-red-500">
              {formatPrice(order.totalAmount)}
            </Text>
          </div>
        </Card>

        <Card className="mb-4">
          <Title level={5} className="mb-4">选择支付方式</Title>
          <Radio.Group
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="w-full"
          >
            <Space direction="vertical" className="w-full" size="middle">
              <Radio.Button
                value="alipay"
                className="w-full h-16 flex items-center px-4"
              >
                <div className="flex items-center">
                  <AlipayCircleOutlined className="text-2xl text-blue-500 mr-3" />
                  <span className="text-base">支付宝</span>
                </div>
              </Radio.Button>
              <Radio.Button
                value="wechat"
                className="w-full h-16 flex items-center px-4"
              >
                <div className="flex items-center">
                  <WechatOutlined className="text-2xl text-green-500 mr-3" />
                  <span className="text-base">微信支付</span>
                </div>
              </Radio.Button>
              <Radio.Button
                value="bank"
                className="w-full h-16 flex items-center px-4"
              >
                <div className="flex items-center">
                  <CreditCardOutlined className="text-2xl text-purple-500 mr-3" />
                  <span className="text-base">银行卡</span>
                </div>
              </Radio.Button>
            </Space>
          </Radio.Group>
        </Card>

        <Card>
          <div className="flex justify-between items-center">
            <div>
              <Text type="secondary">支付方式：</Text>
              <Text strong>{getPaymentMethodLabel(paymentMethod)}</Text>
            </div>
            <Button
              type="primary"
              size="large"
              onClick={handlePay}
              loading={payMutation.isPending}
              className="px-12"
            >
              立即支付 {formatPrice(order.totalAmount)}
            </Button>
          </div>
        </Card>

        <div className="text-center mt-4">
          <Button type="link" onClick={() => navigate('/cart')}>
            返回购物车
          </Button>
          <Button type="link" onClick={() => navigate('/order')}>
            查看订单
          </Button>
        </div>
      </div>
    </MainLayout>
  );
};

export default Pay;
