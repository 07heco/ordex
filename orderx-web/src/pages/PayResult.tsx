import React from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { Card, Button, Result, Descriptions, Spin, Typography } from 'antd';
import { CheckCircleOutlined, CloseCircleOutlined, ShoppingOutlined, UnorderedListOutlined } from '@ant-design/icons';
import { useQuery } from '@tanstack/react-query';
import MainLayout from '../components/Layout/MainLayout';
import { getOrderById } from '../api/order';
import type { Order } from '../types';

const { Title, Text } = Typography;

const PayResult: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const status = searchParams.get('status');

  const { data: order, isLoading } = useQuery<Order>({
    queryKey: ['order', orderId],
    queryFn: async () => {
      const response = await getOrderById(Number(orderId));
      return response.data.data;
    },
    enabled: !!orderId,
  });

  const formatPrice = (price: number) => {
    return `¥${price.toFixed(2)}`;
  };

  const getResultConfig = () => {
    switch (status) {
      case 'success':
      case 'already_paid':
        return {
          icon: <CheckCircleOutlined style={{ color: '#52c41a' }} />,
          title: '支付成功',
          subTitle: '您的订单已支付成功，请等待发货',
          status: 'success' as const,
        };
      case 'failed':
        return {
          icon: <CloseCircleOutlined style={{ color: '#ff4d4f' }} />,
          title: '支付失败',
          subTitle: '支付遇到问题，请重新尝试',
          status: 'error' as const,
        };
      default:
        return {
          icon: <CheckCircleOutlined style={{ color: '#52c41a' }} />,
          title: '支付成功',
          subTitle: '您的订单已支付成功',
          status: 'success' as const,
        };
    }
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

  const resultConfig = getResultConfig();

  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto py-8">
        <Card>
          <Result
            icon={resultConfig.icon}
            title={<Title level={3}>{resultConfig.title}</Title>}
            subTitle={resultConfig.subTitle}
            status={resultConfig.status}
            extra={[
              <Button
                type="primary"
                key="orders"
                icon={<UnorderedListOutlined />}
                onClick={() => navigate('/order')}
              >
                查看订单
              </Button>,
              <Button
                key="shopping"
                icon={<ShoppingOutlined />}
                onClick={() => navigate('/')}
              >
                继续购物
              </Button>,
            ]}
          />
        </Card>

        {order && (
          <Card className="mt-4" title="订单信息">
            <Descriptions column={1} bordered size="small">
              <Descriptions.Item label="订单号">{order.orderNo}</Descriptions.Item>
              <Descriptions.Item label="订单状态">
                <Text type={order.orderStatus === 1 ? 'success' : 'warning'}>
                  {order.orderStatusDesc}
                </Text>
              </Descriptions.Item>
              <Descriptions.Item label="支付方式">{order.paymentMethod || '-'}</Descriptions.Item>
              <Descriptions.Item label="收货人">{order.receiver}</Descriptions.Item>
              <Descriptions.Item label="联系电话">{order.phone}</Descriptions.Item>
              <Descriptions.Item label="收货地址">{order.address}</Descriptions.Item>
              <Descriptions.Item label="订单金额">
                <Text strong className="text-lg text-red-500">
                  {formatPrice(order.totalAmount)}
                </Text>
              </Descriptions.Item>
              <Descriptions.Item label="下单时间">{order.createTime}</Descriptions.Item>
            </Descriptions>

            <div className="mt-4">
              <Title level={5}>商品明细</Title>
              <div className="bg-gray-50 rounded-lg p-4">
                {order.orderItems?.map((item) => (
                  <div key={item.id} className="flex justify-between items-center py-2 border-b border-gray-200 last:border-b-0">
                    <div className="flex-1">
                      <Text>{item.productName}</Text>
                      <Text type="secondary" className="ml-2">x{item.quantity}</Text>
                    </div>
                    <Text strong>{formatPrice(item.totalPrice)}</Text>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        )}
      </div>
    </MainLayout>
  );
};

export default PayResult;
