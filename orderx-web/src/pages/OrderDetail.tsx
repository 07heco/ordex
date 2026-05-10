import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Card,
  Descriptions,
  Image,
  Tag,
  Button,
  Steps,
  Spin,
  Divider,
  Popconfirm,
  Typography,
  Row,
  Col,
  Space,
  Empty,
  Tooltip,
} from 'antd';
import {
  ClockCircleOutlined,
  CarOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  EnvironmentOutlined,
  PhoneOutlined,
  UserOutlined,
  PayCircleOutlined,
  ShoppingOutlined,
  LeftOutlined,
  CreditCardOutlined,
  DeleteOutlined,
  RedoOutlined,
  CopyOutlined,
  ArrowLeftOutlined,
} from '@ant-design/icons';
import { useParams, useNavigate } from 'react-router-dom';
import MainLayout from '../components/Layout/MainLayout';
import { showSuccess, showError } from '../components/Common/Toast';
import { getOrderById, cancelOrder, payOrder } from '../api/order';
import type { Order } from '../types';

const { Title, Text } = Typography;

const STATUS_CONFIG: Record<number, { label: string; color: string; bgColor: string }> = {
  0: { label: '待付款', color: 'orange', bgColor: 'bg-orange-50' },
  1: { label: '待发货', color: 'blue', bgColor: 'bg-blue-50' },
  2: { label: '待收货', color: 'cyan', bgColor: 'bg-cyan-50' },
  3: { label: '已完成', color: 'green', bgColor: 'bg-green-50' },
  4: { label: '已取消', color: 'default', bgColor: 'bg-gray-50' },
};

const PAYMENT_METHOD_MAP: Record<string, string> = {
  ALIPAY: '支付宝',
  WECHAT: '微信支付',
  BANK_CARD: '银行卡',
  CASH: '货到付款',
};

const OrderDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: order, isLoading, isError } = useQuery({
    queryKey: ['order', id],
    queryFn: async () => {
      if (!id) return null;
      const response = await getOrderById(Number(id));
      return response.data.data;
    },
    enabled: !!id,
  });

  const cancelMutation = useMutation({
    mutationFn: () => cancelOrder(Number(id)),
    onSuccess: () => {
      showSuccess('订单已取消');
      queryClient.invalidateQueries({ queryKey: ['order', id] });
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
    onError: () => {
      showError('取消订单失败');
    },
  });

  const payMutation = useMutation({
    mutationFn: () => payOrder(Number(id), 'ALIPAY'),
    onSuccess: () => {
      showSuccess('支付成功');
      queryClient.invalidateQueries({ queryKey: ['order', id] });
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
    onError: () => {
      showError('支付失败');
    },
  });

  const formatPrice = (price: number) => `¥${price.toFixed(2)}`;

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const copyOrderNo = () => {
    if (order?.orderNo) {
      navigator.clipboard.writeText(order.orderNo);
      showSuccess('订单号已复制');
    }
  };

  const getStatusStep = (status: number): number => {
    switch (status) {
      case 0:
        return 0;
      case 1:
        return 1;
      case 2:
        return 2;
      case 3:
        return 3;
      case 4:
        return -1;
      default:
        return 0;
    }
  };

  const handleConfirmReceipt = () => {
    showSuccess('确认收货成功');
    queryClient.invalidateQueries({ queryKey: ['order', id] });
    queryClient.invalidateQueries({ queryKey: ['orders'] });
  };

  const handleBuyAgain = () => {
    navigate('/');
    showSuccess('正在为您跳转...');
  };

  const OrderTimeline: React.FC<{ order: Order }> = ({ order }) => {
    const currentStep = getStatusStep(order.orderStatus);

    if (order.orderStatus === 4) {
      return (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <CloseCircleOutlined className="text-6xl text-gray-400 mb-4" />
            <Title level={3} className="!mb-2 text-gray-500">订单已取消</Title>
            <Text type="secondary">您的订单已取消，欢迎下次光临</Text>
          </div>
        </div>
      );
    }

    return (
      <Steps
        current={currentStep}
        items={[
          {
            title: '提交订单',
            description: formatDate(order.createTime),
            icon: <ShoppingOutlined />,
          },
          {
            title: '等待付款',
            description: order.orderStatus >= 1 ? '支付成功' : '请尽快完成支付',
            icon: <ClockCircleOutlined />,
          },
          {
            title: '等待发货',
            description: order.orderStatus >= 2 ? '商品已发出' : '商家正在准备发货',
            icon: <CarOutlined />,
          },
          {
            title: '等待收货',
            description: order.orderStatus >= 3 ? '已确认收货' : '商品正在配送中',
            icon: <CarOutlined />,
          },
          {
            title: '交易完成',
            description: order.orderStatus >= 3 ? '感谢您的购买' : '',
            icon: <CheckCircleOutlined />,
          },
        ]}
        className="px-4 py-8"
      />
    );
  };

  if (isLoading) {
    return (
      <MainLayout>
        <div className="flex justify-center items-center min-h-[500px]">
          <Spin size="large" tip="加载订单详情..." />
        </div>
      </MainLayout>
    );
  }

  if (isError || !order) {
    return (
      <MainLayout>
        <div className="max-w-4xl mx-auto px-4 py-12">
          <Empty
            description="订单不存在"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          >
            <Button type="primary" onClick={() => navigate('/orders')}>
              返回订单列表
            </Button>
          </Empty>
        </div>
      </MainLayout>
    );
  }

  const statusConfig = STATUS_CONFIG[order.orderStatus] || STATUS_CONFIG[0];
  const shippingFee = order.totalAmount > 99 ? 0 : 10;
  const discount = 0;

  return (
    <MainLayout>
      <div className="bg-gray-50 min-h-screen py-6">
        <div className="max-w-7xl mx-auto px-4 space-y-6">
          <div className="flex items-center gap-4">
            <Button
              icon={<ArrowLeftOutlined />}
              onClick={() => navigate('/orders')}
              className="rounded-lg"
            >
              返回订单列表
            </Button>
            <Title level={2} className="!mb-0">订单详情</Title>
          </div>

          <Card className="shadow-sm rounded-xl border-0 overflow-hidden">
            <div
              className={`px-8 py-6 flex items-center justify-between ${statusConfig.bgColor} border-b border-gray-100`}
            >
              <div className="flex items-center gap-4">
                <div>
                  <Text className="text-gray-500 mr-2">订单编号:</Text>
                  <Text strong className="text-lg mr-2">{order.orderNo}</Text>
                  <Tooltip title="复制订单号">
                    <Button
                      type="text"
                      icon={<CopyOutlined />}
                      onClick={copyOrderNo}
                      className="text-gray-400"
                    />
                  </Tooltip>
                </div>
                <Divider type="vertical" className="h-6" />
                <Text className="text-gray-500">
                  下单时间: {formatDate(order.createTime)}
                </Text>
              </div>
              <Tag
                color={statusConfig.color}
                className="text-xl px-6 py-2 rounded-full"
              >
                {statusConfig.label}
              </Tag>
            </div>
            <OrderTimeline order={order} />
          </Card>

          <Row gutter={[24, 24]}>
            <Col xs={24} lg={16}>
              <Card
                title={
                  <div className="flex items-center gap-2">
                    <ShoppingOutlined className="text-blue-500" />
                    <span>商品信息</span>
                  </div>
                }
                className="shadow-sm rounded-xl border-0"
              >
                <div className="divide-y divide-gray-100">
                  {order.orderItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-6 py-6 first:pt-0 last:pb-0">
                      <div className="w-28 h-28 flex-shrink-0 bg-gray-50 rounded-xl overflow-hidden border border-gray-100">
                        <Image
                          src={item.imageUrl || '/placeholder.png'}
                          alt={item.productName}
                          className="w-full h-full object-cover"
                          preview={false}
                          fallback="/placeholder.png"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-lg font-medium text-gray-800 mb-3 line-clamp-2">
                          {item.productName}
                        </h4>
                        <Row gutter={[16, 8]}>
                          <Col xs={12} sm={8}>
                            <Text type="secondary">单价: {formatPrice(item.price)}</Text>
                          </Col>
                          <Col xs={12} sm={8}>
                            <Text type="secondary">数量: x{item.quantity}</Text>
                          </Col>
                          <Col xs={24} sm={8}>
                            <div className="text-right">
                              <Text className="text-xl font-bold text-red-500">
                                {formatPrice(item.totalPrice)}
                              </Text>
                            </div>
                          </Col>
                        </Row>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </Col>

            <Col xs={24} lg={8}>
              <div className="space-y-6">
                <Card
                  title={
                    <div className="flex items-center gap-2">
                      <EnvironmentOutlined className="text-green-500" />
                      <span>收货信息</span>
                    </div>
                  }
                  className="shadow-sm rounded-xl border-0"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <UserOutlined className="text-gray-400" />
                      <Text strong className="text-lg">{order.receiver}</Text>
                    </div>
                    <div className="flex items-center gap-3">
                      <PhoneOutlined className="text-gray-400" />
                      <Text>{order.phone}</Text>
                    </div>
                    <div className="flex items-start gap-3">
                      <EnvironmentOutlined className="text-gray-400 mt-1" />
                      <Text className="text-gray-600 leading-relaxed">{order.address}</Text>
                    </div>
                  </div>
                </Card>

                <Card
                  title={
                    <div className="flex items-center gap-2">
                      <PayCircleOutlined className="text-orange-500" />
                      <span>订单信息</span>
                    </div>
                  }
                  className="shadow-sm rounded-xl border-0"
                >
                  <Descriptions column={1} size="small">
                    <Descriptions.Item label="支付方式">
                      {PAYMENT_METHOD_MAP[order.paymentMethod] || order.paymentMethod || '未支付'}
                    </Descriptions.Item>
                    {order.transactionId && (
                      <Descriptions.Item label="交易号">
                        {order.transactionId}
                      </Descriptions.Item>
                    )}
                    {order.remark && (
                      <Descriptions.Item label="订单备注">
                        {order.remark}
                      </Descriptions.Item>
                    )}
                  </Descriptions>
                </Card>

                <Card
                  title={
                    <div className="flex items-center gap-2">
                      <PayCircleOutlined className="text-red-500" />
                      <span>价格明细</span>
                    </div>
                  }
                  className="shadow-sm rounded-xl border-0"
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <Text className="text-gray-600">商品总价</Text>
                      <Text>{formatPrice(order.totalAmount)}</Text>
                    </div>
                    <div className="flex justify-between items-center">
                      <Text className="text-gray-600">运费</Text>
                      <Text>{shippingFee === 0 ? '免运费' : formatPrice(shippingFee)}</Text>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between items-center text-green-600">
                        <Text>优惠</Text>
                        <Text>-{formatPrice(discount)}</Text>
                      </div>
                    )}
                    <Divider className="my-3" />
                    <div className="flex justify-between items-center">
                      <Text className="text-lg font-medium">实付金额</Text>
                      <Text className="text-3xl font-bold text-red-500">
                        {formatPrice(order.totalAmount + shippingFee - discount)}
                      </Text>
                    </div>
                  </div>
                </Card>
              </div>
            </Col>
          </Row>

          <Card className="shadow-sm rounded-xl border-0">
            <div className="flex justify-between items-center">
              <Space size="middle">
                <Button
                  icon={<LeftOutlined />}
                  onClick={() => navigate('/orders')}
                  size="large"
                  className="rounded-lg"
                >
                  返回订单列表
                </Button>
              </Space>
              <Space size="middle">
                {order.orderStatus === 0 && (
                  <>
                    <Popconfirm
                      title="确定要取消该订单吗？"
                      description="取消后将无法恢复，请谨慎操作"
                      onConfirm={() => cancelMutation.mutate()}
                      okText="确定取消"
                      cancelText="再想想"
                      okButtonProps={{ danger: true }}
                    >
                      <Button
                        size="large"
                        icon={<DeleteOutlined />}
                        danger
                        loading={cancelMutation.isPending}
                        className="rounded-lg"
                      >
                        取消订单
                      </Button>
                    </Popconfirm>
                    <Button
                      type="primary"
                      size="large"
                      loading={payMutation.isPending}
                      onClick={() => payMutation.mutate()}
                      icon={<CreditCardOutlined />}
                      className="rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 border-0"
                    >
                      立即付款
                    </Button>
                  </>
                )}
                {order.orderStatus === 2 && (
                  <Popconfirm
                    title="确定已收到商品吗？"
                    description="确认收货后订单将完成"
                    onConfirm={handleConfirmReceipt}
                    okText="确定收货"
                    cancelText="再等等"
                  >
                    <Button
                      type="primary"
                      size="large"
                      icon={<CheckCircleOutlined />}
                      className="rounded-lg bg-gradient-to-r from-green-500 to-green-600 border-0"
                    >
                      确认收货
                    </Button>
                  </Popconfirm>
                )}
                {order.orderStatus === 3 && (
                  <Button
                    type="primary"
                    size="large"
                    ghost
                    icon={<RedoOutlined />}
                    onClick={handleBuyAgain}
                    className="rounded-lg"
                  >
                    再次购买
                  </Button>
                )}
              </Space>
            </div>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
};

export default OrderDetail;
