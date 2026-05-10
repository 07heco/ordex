import { useEffect, useMemo } from 'react';
import {
  Card,
  Row,
  Col,
  Avatar,
  Typography,
  List,
  Tag,
  Empty,
  Skeleton,
  Button,
  Statistic,
  Divider,
  Progress,
} from 'antd';
import {
  UserOutlined,
  ShoppingOutlined,
  GiftOutlined,
  SettingOutlined,
  RightOutlined,
  WalletOutlined,
  StarOutlined,
  HeartOutlined,
  MessageOutlined,
  SecurityScanOutlined,
  TruckOutlined,
  CreditCardOutlined,
  QuestionCircleOutlined,
  CustomerServiceOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import MainLayout from '../components/Layout/MainLayout';
import { useUserStore } from '../store/userStore';
import { getOrdersByUserId } from '../api/order';
import type { Order } from '../types';

const { Title, Text } = Typography;

const UserCenter: React.FC = () => {
  const navigate = useNavigate();
  const { user, isLogin } = useUserStore();

  useEffect(() => {
    if (!isLogin) {
      navigate('/login', { replace: true });
    }
  }, [isLogin, navigate]);

  const { data: ordersData, isLoading: ordersLoading } = useQuery<Order[]>({
    queryKey: ['orders', user?.id],
    queryFn: async () => {
      const response = await getOrdersByUserId(user!.id);
      return response.data.data;
    },
    enabled: !!user?.id,
  });

  const recentOrders = ordersData?.slice(0, 3) || [];

  const orderStats = useMemo(() => {
    if (!ordersData)
      return {
        pendingPayment: 0,
        pendingShipment: 0,
        pendingReceipt: 0,
        completed: 0,
      };
    return {
      pendingPayment: ordersData.filter((o) => o.orderStatus === 0).length,
      pendingShipment: ordersData.filter((o) => o.orderStatus === 1).length,
      pendingReceipt: ordersData.filter((o) => o.orderStatus === 2).length,
      completed: ordersData.filter((o) => o.orderStatus === 3).length,
    };
  }, [ordersData]);

  const getOrderStatusColor = (status: number) => {
    const colors: Record<number, string> = {
      0: 'orange',
      1: 'blue',
      2: 'cyan',
      3: 'green',
      4: 'default',
    };
    return colors[status] || 'default';
  };

  const getOrderStatusLabel = (status: number) => {
    const labels: Record<number, string> = {
      0: '待付款',
      1: '待发货',
      2: '待收货',
      3: '已完成',
      4: '已取消',
    };
    return labels[status] || '未知';
  };

  const quickActions = [
    {
      icon: <ShoppingOutlined className="text-blue-500" />,
      title: '我的订单',
      desc: '查看全部订单',
      link: '/orders',
      bgColor: 'bg-blue-50',
    },
    {
      icon: <GiftOutlined className="text-orange-500" />,
      title: '我的优惠券',
      desc: '查看可用优惠',
      link: '/coupons',
      bgColor: 'bg-orange-50',
    },
    {
      icon: <StarOutlined className="text-yellow-500" />,
      title: '我的收藏',
      desc: '收藏的商品',
      link: '/favorites',
      bgColor: 'bg-yellow-50',
    },
    {
      icon: <HeartOutlined className="text-red-500" />,
      title: '我的足迹',
      desc: '浏览历史',
      link: '/history',
      bgColor: 'bg-red-50',
    },
  ];

  const menuItems = [
    {
      title: '我的资产',
      items: [
        {
          icon: <WalletOutlined />,
          label: '我的钱包',
          path: '/wallet',
        },
        {
          icon: <CreditCardOutlined />,
          label: '银行卡管理',
          path: '/cards',
        },
        {
          icon: <GiftOutlined />,
          label: '红包卡券',
          path: '/coupons',
        },
      ],
    },
    {
      title: '我的服务',
      items: [
        {
          icon: <TruckOutlined />,
          label: '收货地址',
          path: '/address',
        },
        {
          icon: <SecurityScanOutlined />,
          label: '账号安全',
          path: '/security',
        },
        {
          icon: <MessageOutlined />,
          label: '消息通知',
          path: '/messages',
        },
      ],
    },
    {
      title: '帮助中心',
      items: [
        {
          icon: <QuestionCircleOutlined />,
          label: '常见问题',
          path: '/faq',
        },
        {
          icon: <CustomerServiceOutlined />,
          label: '联系客服',
          path: '/service',
        },
        {
          icon: <SettingOutlined />,
          label: '账户设置',
          path: '/profile',
        },
      ],
    },
  ];

  if (!user) {
    return null;
  }

  return (
    <MainLayout>
      <div className="bg-gray-50 min-h-screen py-6">
        <div className="max-w-7xl mx-auto px-4 space-y-6">
          <Card className="shadow-sm rounded-xl border-0 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-8 py-10">
              <Row gutter={[24, 24]} align="middle">
                <Col xs={24} sm={8} className="text-center sm:text-left">
                  <Avatar
                    size={100}
                    src={user.avatar}
                    icon={<UserOutlined />}
                    className="border-4 border-white shadow-lg"
                  />
                </Col>
                <Col xs={24} sm={16}>
                  <Title level={2} className="!mb-2 !text-white">
                    您好，{user.username}
                  </Title>
                  <div className="space-y-2">
                    {user.email && (
                      <Text className="!text-blue-100 block">
                        邮箱：{user.email}
                      </Text>
                    )}
                    <Text className="!text-blue-100 block">
                      手机：{user.phone}
                    </Text>
                  </div>
                  <div className="mt-4">
                    <Button type="default" ghost icon={<SettingOutlined />}>
                      编辑资料
                    </Button>
                  </div>
                </Col>
              </Row>
            </div>
          </Card>

          <Row gutter={[24, 24]}>
            <Col xs={24} lg={18}>
              <Card
                title={
                  <div className="flex items-center gap-2">
                    <ShoppingOutlined className="text-blue-500" />
                    <span>我的订单</span>
                  </div>
                }
                className="shadow-sm rounded-xl border-0 mb-6"
                extra={
                  <Link to="/orders">
                    <Button type="link" icon={<RightOutlined />}>
                      查看全部
                    </Button>
                  </Link>
                }
              >
                <Row gutter={[16, 16]} className="mb-6">
                  <Col xs={12} sm={6}>
                    <Link to="/orders?status=0">
                      <div className="text-center p-4 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
                        <Statistic
                          title="待付款"
                          value={orderStats.pendingPayment}
                          valueStyle={{ color: '#faad14' }}
                        />
                      </div>
                    </Link>
                  </Col>
                  <Col xs={12} sm={6}>
                    <Link to="/orders?status=1">
                      <div className="text-center p-4 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
                        <Statistic
                          title="待发货"
                          value={orderStats.pendingShipment}
                          valueStyle={{ color: '#1890ff' }}
                        />
                      </div>
                    </Link>
                  </Col>
                  <Col xs={12} sm={6}>
                    <Link to="/orders?status=2">
                      <div className="text-center p-4 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
                        <Statistic
                          title="待收货"
                          value={orderStats.pendingReceipt}
                          valueStyle={{ color: '#13c2c2' }}
                        />
                      </div>
                    </Link>
                  </Col>
                  <Col xs={12} sm={6}>
                    <Link to="/orders?status=3">
                      <div className="text-center p-4 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
                        <Statistic
                          title="已完成"
                          value={orderStats.completed}
                          valueStyle={{ color: '#52c41a' }}
                        />
                      </div>
                    </Link>
                  </Col>
                </Row>

                <Divider className="my-4" />

                {ordersLoading ? (
                  <Skeleton active paragraph={{ rows: 3 }} />
                ) : recentOrders.length > 0 ? (
                  <List
                    dataSource={recentOrders}
                    renderItem={(order: Order) => (
                      <List.Item
                        className="hover:bg-gray-50 rounded-lg px-4 -mx-4 transition-colors"
                        actions={[
                          <Link to={`/order/${order.id}`} key="detail">
                            <Button type="link" size="small">
                              查看详情
                            </Button>
                          </Link>,
                        ]}
                      >
                        <List.Item.Meta
                          title={
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <Text strong>订单号：{order.orderNo}</Text>
                                <Tag color={getOrderStatusColor(order.orderStatus)}>
                                  {getOrderStatusLabel(order.orderStatus)}
                                </Tag>
                              </div>
                              <Text strong className="text-red-500">
                                ¥{order.totalAmount.toFixed(2)}
                              </Text>
                            </div>
                          }
                          description={
                            <div className="space-y-1 pt-1">
                              <Text type="secondary" className="text-sm">
                                {order.orderItems.map((item) => item.productName).join('、')}
                              </Text>
                              <Text type="secondary" className="text-sm">
                                下单时间：{new Date(order.createTime).toLocaleString()}
                              </Text>
                            </div>
                          }
                        />
                      </List.Item>
                    )}
                  />
                ) : (
                  <Empty
                    description="暂无订单"
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                  >
                    <Button type="primary" onClick={() => navigate('/')}>
                      去购物
                    </Button>
                  </Empty>
                )}
              </Card>

              <Card
                title={
                  <div className="flex items-center gap-2">
                    <StarOutlined className="text-yellow-500" />
                    <span>快捷入口</span>
                  </div>
                }
                className="shadow-sm rounded-xl border-0"
              >
                <Row gutter={[16, 16]}>
                  {quickActions.map((action) => (
                    <Col xs={12} sm={6} key={action.link}>
                      <Link to={action.link}>
                        <Card
                          hoverable
                          className={`text-center transition-all duration-300 hover:shadow-lg border-0 ${action.bgColor}`}
                          bodyStyle={{ padding: '24px 16px' }}
                        >
                          <div className="text-4xl mb-3">{action.icon}</div>
                          <Title level={5} className="!mb-1 !text-gray-800">
                            {action.title}
                          </Title>
                          <Text type="secondary" className="text-sm">
                            {action.desc}
                          </Text>
                        </Card>
                      </Link>
                    </Col>
                  ))}
                </Row>
              </Card>
            </Col>

            <Col xs={24} lg={6}>
              <div className="space-y-6">
                <Card
                  title={
                    <div className="flex items-center gap-2">
                      <UserOutlined className="text-green-500" />
                      <span>会员权益</span>
                    </div>
                  }
                  className="shadow-sm rounded-xl border-0"
                >
                  <div className="space-y-4">
                    <div className="text-center">
                      <Tag color="blue" className="text-lg px-4 py-1">
                        普通会员
                      </Tag>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <Text type="secondary">成长值</Text>
                        <Text>1,250 / 5,000</Text>
                      </div>
                      <Progress percent={25} status="active" />
                    </div>
                    <Divider className="my-2" />
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircleOutlined className="text-green-500" />
                        <Text>专属客服</Text>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircleOutlined className="text-green-500" />
                        <Text>生日礼包</Text>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircleOutlined className="text-green-500" />
                        <Text>专属优惠</Text>
                      </div>
                    </div>
                  </div>
                </Card>

                {menuItems.map((menu, menuIndex) => (
                  <Card
                    key={menuIndex}
                    title={
                      <Text strong className="text-gray-700">
                        {menu.title}
                      </Text>
                    }
                    className="shadow-sm rounded-xl border-0"
                    bodyStyle={{ padding: '8px 0' }}
                  >
                    <List
                      dataSource={menu.items}
                      renderItem={(item) => (
                        <List.Item
                          className="hover:bg-gray-50 cursor-pointer transition-colors px-4"
                          onClick={() => navigate(item.path)}
                        >
                          <div className="flex items-center justify-between w-full py-2">
                            <div className="flex items-center gap-3">
                              <span className="text-gray-400">{item.icon}</span>
                              <Text>{item.label}</Text>
                            </div>
                            <RightOutlined className="text-gray-400 text-sm" />
                          </div>
                        </List.Item>
                      )}
                    />
                  </Card>
                ))}
              </div>
            </Col>
          </Row>
        </div>
      </div>
    </MainLayout>
  );
};

export default UserCenter;
