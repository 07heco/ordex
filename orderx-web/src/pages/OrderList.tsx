import React, { useState, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Card,
  Tabs,
  Button,
  Image,
  Tag,
  Pagination,
  Spin,
  Popconfirm,
  Typography,
  Space,
  Divider,
  Statistic,
  Row,
  Col,
  Empty,
} from 'antd';
import {
  ClockCircleOutlined,
  CarOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  PayCircleOutlined,
  ShoppingOutlined,
  EyeOutlined,
  CreditCardOutlined,
  RedoOutlined,
  DeleteOutlined,
  ArrowRightOutlined,
  CalendarOutlined,
  ShopOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../components/Layout/MainLayout';
import { showSuccess, showError } from '../components/Common/Toast';
import { useUserStore } from '../store/userStore';
import { getOrdersByUserId, cancelOrder, payOrder } from '../api/order';
import type { Order } from '../types';

const { Title, Text } = Typography;

const ORDER_STATUS = {
  ALL: -1,
  PENDING_PAYMENT: 1,
  PENDING_SHIPMENT: 2,
  PENDING_RECEIPT: 3,
  COMPLETED: 3,
  CANCELLED: 4,
};

const STATUS_CONFIG: Record<
  number,
  { label: string; color: string; icon: React.ReactNode; bgColor: string }
> = {
  1: {
    label: '待付款',
    color: 'orange',
    icon: <ClockCircleOutlined />,
    bgColor: 'bg-orange-50',
  },
  2: {
    label: '已支付',
    color: 'blue',
    icon: <PayCircleOutlined />,
    bgColor: 'bg-blue-50',
  },
  3: {
    label: '已完成',
    color: 'green',
    icon: <CheckCircleOutlined />,
    bgColor: 'bg-green-50',
  },
  4: {
    label: '已取消',
    color: 'default',
    icon: <CloseCircleOutlined />,
    bgColor: 'bg-gray-50',
  },
};

const PAGE_SIZE = 10;

const OrderList: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useUserStore();

  const [activeTab, setActiveTab] = useState(ORDER_STATUS.ALL);
  const [currentPage, setCurrentPage] = useState(1);

  const { data: orders, isLoading, isError } = useQuery({
    queryKey: ['orders', user?.id],
    queryFn: async () => {
      if (!user?.id) return [];
      const response = await getOrdersByUserId(user.id);
      return response.data.data;
    },
    enabled: !!user?.id,
  });

  const cancelMutation = useMutation({
    mutationFn: (orderId: number) => cancelOrder(orderId),
    onSuccess: () => {
      showSuccess('订单已取消');
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
    onError: () => {
      showError('取消订单失败');
    },
  });

  const payMutation = useMutation({
    mutationFn: ({ orderId, paymentMethod }: { orderId: number; paymentMethod: string }) =>
      payOrder(orderId, paymentMethod),
    onSuccess: () => {
      showSuccess('支付成功');
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
    onError: () => {
      showError('支付失败');
    },
  });

  const filteredOrders = useMemo(() => {
    if (!orders) return [];
    if (activeTab === ORDER_STATUS.ALL) return orders;
    return orders.filter((order) => order.orderStatus === activeTab);
  }, [orders, activeTab]);

  const paginatedOrders = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredOrders.slice(start, start + PAGE_SIZE);
  }, [filteredOrders, currentPage]);

  const formatPrice = (price: number) => `¥${price.toFixed(2)}`;

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleCancelOrder = (orderId: number) => {
    cancelMutation.mutate(orderId);
  };

  const handlePayOrder = (orderId: number) => {
    payMutation.mutate({ orderId, paymentMethod: 'ALIPAY' });
  };

  const handleBuyAgain = () => {
    navigate('/');
    showSuccess('正在为您跳转...');
  };

  const stats = useMemo(() => {
    if (!orders)
      return {
        all: 0,
        pendingPayment: 0,
        pendingShipment: 0,
        pendingReceipt: 0,
        completed: 0,
      };
    return {
      all: orders.length,
      pendingPayment: orders.filter((o) => o.orderStatus === 1).length,
      pendingShipment: orders.filter((o) => o.orderStatus === 2).length,
      pendingReceipt: orders.filter((o) => o.orderStatus === 3).length,
      completed: orders.filter((o) => o.orderStatus === 3).length,
    };
  }, [orders]);

  const tabItems = [
    { key: String(ORDER_STATUS.ALL), label: `全部订单` },
    { key: String(ORDER_STATUS.PENDING_PAYMENT), label: `待付款` },
    { key: String(ORDER_STATUS.PENDING_SHIPMENT), label: `待发货` },
    { key: String(ORDER_STATUS.PENDING_RECEIPT), label: `待收货` },
    { key: String(ORDER_STATUS.COMPLETED), label: `已完成` },
    { key: String(ORDER_STATUS.CANCELLED), label: `已取消` },
  ];

  const OrderCard: React.FC<{ order: Order }> = ({ order }) => {
    const statusConfig = STATUS_CONFIG[order.orderStatus] || STATUS_CONFIG[0];

    return (
      <Card
        className="mb-6 hover:shadow-xl transition-all duration-300 border-0 rounded-xl overflow-hidden"
        bodyStyle={{ padding: 0 }}
      >
        <div
          className={`px-6 py-4 flex items-center justify-between border-b border-gray-50 ${statusConfig.bgColor}`}
        >
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <ShopOutlined className="text-gray-500" />
              <Text className="text-gray-600 font-medium">OrderX商城</Text>
            </div>
            <Divider type="vertical" className="h-4" />
            <div className="flex items-center gap-2">
              <CalendarOutlined className="text-gray-400" />
              <Text className="text-gray-500 text-sm">{formatDate(order.createTime)}</Text>
            </div>
            <Divider type="vertical" className="h-4" />
            <Text className="text-gray-500 text-sm">订单号: {order.orderNo}</Text>
          </div>
          <Tag
            color={statusConfig.color}
            icon={statusConfig.icon}
            className="text-base px-4 py-1 rounded-full"
          >
            {statusConfig.label}
          </Tag>
        </div>

        <div
          className="p-6 cursor-pointer hover:bg-gray-50 transition-colors"
          onClick={() => navigate(`/order/${order.id}`)}
        >
          <div className="space-y-4">
            {order.orderItems.slice(0, 2).map((item) => (
              <div key={item.id} className="flex items-center gap-4">
                <div className="w-24 h-24 flex-shrink-0 bg-gray-50 rounded-xl overflow-hidden border border-gray-100">
                  <Image
                    src={item.imageUrl || '/placeholder.png'}
                    alt={item.productName}
                    className="w-full h-full object-cover"
                    preview={false}
                    fallback="/placeholder.png"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-base font-medium text-gray-800 mb-2 line-clamp-2">
                    {item.productName}
                  </h4>
                  <div className="flex items-center justify-between">
                    <Text className="text-gray-400 text-sm">x{item.quantity}</Text>
                    <Text className="text-red-500 font-bold text-lg">
                      {formatPrice(item.price)}
                    </Text>
                  </div>
                </div>
              </div>
            ))}
            {order.orderItems.length > 2 && (
              <div className="text-center py-2 text-gray-400">
                <Text className="text-sm">
                  还有 {order.orderItems.length - 2} 件商品，点击查看详情
                  <ArrowRightOutlined className="ml-1" />
                </Text>
              </div>
            )}
          </div>
        </div>

        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <Text className="text-gray-600">
                共 <span className="font-bold text-gray-800">{order.orderItems.length}</span> 件商品
              </Text>
              <Divider type="vertical" className="h-4" />
              <div>
                <Text className="text-gray-500 mr-2">实付金额:</Text>
                <Text className="text-2xl font-bold text-red-500">
                  {formatPrice(order.totalAmount)}
                </Text>
              </div>
            </div>
            <Space size="middle">
              <Button
                size="large"
                icon={<EyeOutlined />}
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/order/${order.id}`);
                }}
                className="rounded-lg"
              >
                查看详情
              </Button>
              {order.orderStatus === ORDER_STATUS.PENDING_PAYMENT && (
                <>
                  <Popconfirm
                    title="确定要取消该订单吗？"
                    description="取消后将无法恢复，请谨慎操作"
                    onConfirm={() => handleCancelOrder(order.id)}
                    okText="确定取消"
                    cancelText="再想想"
                    okButtonProps={{ danger: true }}
                  >
                    <Button
                      size="large"
                      icon={<DeleteOutlined />}
                      danger
                      className="rounded-lg"
                    >
                      取消订单
                    </Button>
                  </Popconfirm>
                  <Button
                    type="primary"
                    size="large"
                    loading={payMutation.isPending}
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePayOrder(order.id);
                    }}
                    icon={<CreditCardOutlined />}
                    className="rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 border-0"
                  >
                    立即付款
                  </Button>
                </>
              )}
              {order.orderStatus === ORDER_STATUS.COMPLETED && (
                <Button
                  type="primary"
                  size="large"
                  ghost
                  icon={<RedoOutlined />}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleBuyAgain();
                  }}
                  className="rounded-lg"
                >
                  再次购买
                </Button>
              )}
            </Space>
          </div>
        </div>
      </Card>
    );
  };

  if (!user) {
    return (
      <MainLayout>
        <div className="bg-white rounded-xl shadow-sm p-12">
          <Empty
            description={
              <div className="space-y-2">
                <Text className="text-lg text-gray-600">请先登录</Text>
              </div>
            }
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          >
            <Button type="primary" size="large" onClick={() => navigate('/login')}>
              去登录
            </Button>
          </Empty>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="bg-gray-50 min-h-screen py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-6">
            <Title level={2} className="!mb-0 flex items-center gap-3">
              <PayCircleOutlined className="text-blue-500" />
              我的订单
            </Title>
          </div>

          <Card className="shadow-sm rounded-xl border-0 mb-6">
            <Row gutter={[16, 16]}>
              <Col xs={12} sm={6} md={4}>
                <Statistic
                  title="全部订单"
                  value={stats.all}
                  prefix={<ShoppingOutlined />}
                  valueStyle={{ color: '#1890ff' }}
                />
              </Col>
              <Col xs={12} sm={6} md={4}>
                <Statistic
                  title="待付款"
                  value={stats.pendingPayment}
                  prefix={<ClockCircleOutlined />}
                  valueStyle={{ color: '#faad14' }}
                />
              </Col>
              <Col xs={12} sm={6} md={4}>
                <Statistic
                  title="待发货"
                  value={stats.pendingShipment}
                  prefix={<ShoppingOutlined />}
                  valueStyle={{ color: '#1890ff' }}
                />
              </Col>
              <Col xs={12} sm={6} md={4}>
                <Statistic
                  title="待收货"
                  value={stats.pendingReceipt}
                  prefix={<CarOutlined />}
                  valueStyle={{ color: '#13c2c2' }}
                />
              </Col>
              <Col xs={12} sm={6} md={4}>
                <Statistic
                  title="已完成"
                  value={stats.completed}
                  prefix={<CheckCircleOutlined />}
                  valueStyle={{ color: '#52c41a' }}
                />
              </Col>
            </Row>
          </Card>

          <Card className="shadow-sm rounded-xl border-0 p-0 overflow-hidden">
            <Tabs
              activeKey={String(activeTab)}
              onChange={(key) => {
                setActiveTab(Number(key));
                setCurrentPage(1);
              }}
              items={tabItems}
              className="px-6 pt-4"
              size="large"
              type="card"
            />

            <div className="px-6 pb-8 pt-4">
              {isLoading ? (
                <div className="flex justify-center py-20">
                  <Spin size="large" tip="加载订单中..." />
                </div>
              ) : isError ? (
                <div className="py-20">
                  <Empty
                    description="加载失败，请稍后重试"
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                  >
                    <Button type="primary" onClick={() => window.location.reload()}>
                      重新加载
                    </Button>
                  </Empty>
                </div>
              ) : paginatedOrders.length === 0 ? (
                <div className="py-20">
                  <Empty
                    description="暂无订单"
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                  >
                    <Button type="primary" size="large" onClick={() => navigate('/')}>
                      去购物
                    </Button>
                  </Empty>
                </div>
              ) : (
                <>
                  {paginatedOrders.map((order) => (
                    <OrderCard key={order.id} order={order} />
                  ))}

                  {filteredOrders.length > PAGE_SIZE && (
                    <div className="flex justify-center mt-8">
                      <Pagination
                        current={currentPage}
                        total={filteredOrders.length}
                        pageSize={PAGE_SIZE}
                        onChange={(page) => setCurrentPage(page)}
                        showSizeChanger={false}
                        showTotal={(total) => `共 ${total} 条订单`}
                        className="mb-0"
                      />
                    </div>
                  )}
                </>
              )}
            </div>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
};

export default OrderList;
