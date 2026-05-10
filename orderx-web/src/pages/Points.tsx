import React, { useState } from 'react';
import {
  Card,
  Typography,
  Row,
  Col,
  Progress,
  List,
  Tag,
  Empty,
  Button,
  Tabs,
  Badge,
} from 'antd';
import {
  StarOutlined,
  GiftOutlined,
  TrophyOutlined,
  ShoppingOutlined,
  CreditCardOutlined,
} from '@ant-design/icons';
import MainLayout from '../components/Layout/MainLayout';

const { Title, Text } = Typography;

// 模拟积分记录数据
const mockPointsRecords = [
  {
    id: 1,
    type: 'purchase',
    points: 100,
    description: '购买商品获得积分',
    orderNo: 'ORDER202401010001',
    createTime: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 2,
    type: 'signup',
    points: 50,
    description: '注册送积分',
    createTime: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 3,
    type: 'purchase',
    points: 150,
    description: '购买商品获得积分',
    orderNo: 'ORDER202401020002',
    createTime: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 4,
    type: 'exchange',
    points: -50,
    description: '兑换优惠券',
    createTime: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

// 模拟积分兑换商品数据
const mockExchangeItems = [
  {
    id: 1,
    name: '10元优惠券',
    points: 50,
    description: '满100元可用',
    stock: 100,
    image: 'https://example.com/coupon1.jpg',
  },
  {
    id: 2,
    name: '50元优惠券',
    points: 200,
    description: '满500元可用',
    stock: 50,
    image: 'https://example.com/coupon2.jpg',
  },
  {
    id: 3,
    name: '精美礼品',
    points: 500,
    description: '限量版精美礼品',
    stock: 10,
    image: 'https://example.com/gift1.jpg',
  },
];

const PointsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('records');
  const [currentPoints] = useState(1250);
  const [pointsLevel] = useState(3);

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString('zh-CN');
  };

  const getPointsTypeColor = (type: string, points: number) => {
    if (points < 0) return 'red';
    switch (type) {
      case 'purchase':
        return 'green';
      case 'signup':
        return 'blue';
      case 'exchange':
        return 'orange';
      default:
        return 'default';
    }
  };

  const getPointsTypeIcon = (type: string) => {
    switch (type) {
      case 'purchase':
        return <ShoppingOutlined />;
      case 'signup':
        return <GiftOutlined />;
      case 'exchange':
        return <CreditCardOutlined />;
      default:
        return <StarOutlined />;
    }
  };

  const renderPointsRecord = (record: any) => {
    return (
      <List.Item key={record.id}>
        <List.Item.Meta
          avatar={
            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
              {getPointsTypeIcon(record.type)}
            </div>
          }
          title={
            <div className="flex items-center justify-between">
              <Text strong>{record.description}</Text>
              <Text
                style={{
                  color: getPointsTypeColor(record.type, record.points),
                  fontWeight: 'bold',
                }}
              >
                {record.points > 0 ? '+' : ''}{record.points} 积分
              </Text>
            </div>
          }
          description={
            <div className="flex items-center justify-between mt-1">
              <Text type="secondary" className="text-sm">
                {record.orderNo && `订单号：${record.orderNo}`}
              </Text>
              <Text type="secondary" className="text-sm">
                {formatDate(record.createTime)}
              </Text>
            </div>
          }
        />
      </List.Item>
    );
  };

  const renderExchangeItem = (item: any) => {
    return (
      <Card
        key={item.id}
        hoverable
        className="mb-4 border-0 shadow-sm"
        cover={
          <div className="h-40 bg-gray-100 flex items-center justify-center">
            <GiftOutlined className="text-4xl text-gray-300" />
          </div>
        }
      >
        <div className="flex flex-col h-full">
          <div className="flex justify-between items-start mb-2">
            <Title level={5} className="!mb-0">
              {item.name}
            </Title>
            <Tag color="orange" className="font-bold">
              {item.points} 积分
            </Tag>
          </div>
          <Text type="secondary" className="mb-4 flex-1">
            {item.description}
          </Text>
          <div className="flex justify-between items-center mt-2">
            <Text type="secondary" className="text-sm">
              库存：{item.stock}
            </Text>
            <Button
              type="primary"
              disabled={currentPoints < item.points || item.stock <= 0}
            >
              立即兑换
            </Button>
          </div>
        </div>
      </Card>
    );
  };

  const tabItems = [
    {
      key: 'records',
      label: (
        <span>
          积分记录
          <Badge count={mockPointsRecords.length} className="ml-2" />
        </span>
      ),
    },
    {
      key: 'exchange',
      label: (
        <span>
          积分兑换
          <Badge count={mockExchangeItems.length} className="ml-2" />
        </span>
      ),
    },
  ];

  return (
    <MainLayout showSidebar>
      <div className="max-w-4xl mx-auto">
        <Card className="mb-4">
          <div className="flex items-center justify-between">
            <Title level={4} className="!mb-0">
              <StarOutlined className="mr-2 text-yellow-500" />
              我的积分
            </Title>
          </div>
        </Card>

        <Card className="mb-6">
          <Row gutter={[24, 24]} align="middle">
            <Col xs={24} sm={12} className="text-center sm:text-left">
              <div className="flex items-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-white text-3xl font-bold mr-4">
                  {currentPoints}
                </div>
                <div>
                  <Title level={4} className="!mb-1">
                    当前积分
                  </Title>
                  <Text type="secondary">
                    积分可用于兑换优惠券和礼品
                  </Text>
                </div>
              </div>
            </Col>
            <Col xs={24} sm={12}>
              <div>
                <div className="flex justify-between mb-1">
                  <Text type="secondary">会员等级</Text>
                  <Text>Level {pointsLevel}</Text>
                </div>
                <Progress percent={60} status="active" />
                <Text type="secondary" className="text-sm mt-1 block">
                  再获得 750 积分升级到 Level 4
                </Text>
              </div>
            </Col>
          </Row>
        </Card>

        <Card>
          <Tabs activeKey={activeTab} onChange={setActiveTab} items={tabItems} />

          <div className="mt-4">
            {activeTab === 'records' ? (
              mockPointsRecords.length > 0 ? (
                <List
                  dataSource={mockPointsRecords}
                  renderItem={renderPointsRecord}
                  className="mt-4"
                />
              ) : (
                <Empty description="暂无积分记录" />
              )
            ) : (
              mockExchangeItems.length > 0 ? (
                <Row gutter={[16, 16]} className="mt-4">
                  {mockExchangeItems.map((item) => (
                    <Col xs={24} sm={12} md={8} key={item.id}>
                      {renderExchangeItem(item)}
                    </Col>
                  ))}
                </Row>
              ) : (
                <Empty description="暂无兑换商品" />
              )
            )}
          </div>
        </Card>

        <Card className="mt-6">
          <Title level={5} className="!mb-4">
            <TrophyOutlined className="mr-2" />
            积分规则
          </Title>
          <List
            dataSource={[
              '每消费1元获得1个积分',
              '注册送50积分',
              '首次购物送100积分',
              '生日当月双倍积分',
              '积分有效期为12个月',
              '积分可用于兑换优惠券和礼品',
            ]}
            renderItem={(rule, index) => (
              <List.Item key={index}>
                <Text>{rule}</Text>
              </List.Item>
            )}
          />
        </Card>
      </div>
    </MainLayout>
  );
};

export default PointsPage;
