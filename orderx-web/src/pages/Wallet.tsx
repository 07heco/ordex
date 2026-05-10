import React, { useState } from 'react';
import {
  Card,
  Typography,
  Row,
  Col,
  Button,
  Input,
  List,
  Empty,
  Tabs,
  Badge,
  Modal,
  Form,
  Spin,
  message,
} from 'antd';
import {
  WalletOutlined,
  CreditCardOutlined,
  HistoryOutlined,
  PlusOutlined,
  MinusOutlined,
  ArrowRightOutlined,
} from '@ant-design/icons';
import MainLayout from '../components/Layout/MainLayout';
import { useUserStore } from '../store/userStore';
import { walletApi } from '../api/wallet';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

const { Title, Text } = Typography;

const WalletPage: React.FC = () => {
  const user = useUserStore((state) => state.user);
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState('balance');
  const [rechargeModalVisible, setRechargeModalVisible] = useState(false);
  const [rechargeAmount, setRechargeAmount] = useState('');
  const [form] = Form.useForm();

  const { data: walletInfo, isLoading: walletLoading } = useQuery({
    queryKey: ['wallet', user?.id],
    queryFn: async () => {
      const response = await walletApi.getWallet(user!.id);
      return response.data.data;
    },
    enabled: !!user?.id,
  });

  const { data: transactions, isLoading: transactionsLoading } = useQuery({
    queryKey: ['transactions', user?.id],
    queryFn: async () => {
      const response = await walletApi.getTransactions(user!.id);
      return response.data.data;
    },
    enabled: !!user?.id,
  });

  const rechargeMutation = useMutation({
    mutationFn: async (amount: number) => {
      await walletApi.recharge({
        userId: user!.id,
        amount,
        remark: '余额充值',
      });
    },
    onSuccess: () => {
      message.success('充值成功');
      setRechargeModalVisible(false);
      setRechargeAmount('');
      // 刷新钱包信息和交易记录
      queryClient.invalidateQueries({ queryKey: ['wallet', user?.id] });
      queryClient.invalidateQueries({ queryKey: ['transactions', user?.id] });
    },
    onError: () => {
      message.error('充值失败');
    },
  });

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString('zh-CN');
  };

  const formatPrice = (price: number) => {
    return `¥${price.toFixed(2)}`;
  };

  const getTransactionTypeLabel = (type: string) => {
    const types: Record<string, string> = {
      RECHARGE: '充值',
      PAY: '支付',
      REFUND: '退款',
    };
    return types[type] || type;
  };

  const getTransactionTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      RECHARGE: 'green',
      PAY: 'red',
      REFUND: 'blue',
    };
    return colors[type] || 'default';
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'RECHARGE':
        return <PlusOutlined />;
      case 'PAY':
        return <MinusOutlined />;
      case 'REFUND':
        return <ArrowRightOutlined />;
      default:
        return null;
    }
  };

  const handleRecharge = () => {
    form.validateFields().then((values) => {
      const amount = parseFloat(values.amount);
      if (amount > 0) {
        rechargeMutation.mutate(amount);
      } else {
        message.error('请输入正确的充值金额');
      }
    });
  };

  const renderTransaction = (transaction: any) => {
    return (
      <List.Item key={transaction.id}>
        <List.Item.Meta
          avatar={
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center text-white`}
              style={{ backgroundColor: getTransactionTypeColor(transaction.type) }}
            >
              {getTransactionIcon(transaction.type)}
            </div>
          }
          title={
            <div className="flex items-center justify-between">
              <Text strong>{getTransactionTypeLabel(transaction.type)}</Text>
              <Text
                style={{
                  color: transaction.amount > 0 ? 'green' : 'red',
                  fontWeight: 'bold',
                }}
              >
                {transaction.amount > 0 ? '+' : ''}{formatPrice(transaction.amount)}
              </Text>
            </div>
          }
          description={
            <div className="flex items-center justify-between mt-1">
              <Text type="secondary" className="text-sm">
                {transaction.orderNo ? `订单号：${transaction.orderNo}` : '余额操作'}
              </Text>
              <Text type="secondary" className="text-sm">
                {formatDate(transaction.createTime)}
              </Text>
            </div>
          }
        />
      </List.Item>
    );
  };

  const tabItems = [
    {
      key: 'balance',
      label: '余额管理',
    },
    {
      key: 'transactions',
      label: (
        <span>
          交易记录
          <Badge count={transactions?.length || 0} className="ml-2" />
        </span>
      ),
    },
  ];

  const balance = walletInfo?.balance || 0;

  return (
    <MainLayout showSidebar>
      <div className="max-w-4xl mx-auto">
        <Card className="mb-4">
          <div className="flex items-center justify-between">
            <Title level={4} className="!mb-0">
              <WalletOutlined className="mr-2 text-green-500" />
              我的钱包
            </Title>
          </div>
        </Card>

        <Card>
          <Tabs activeKey={activeTab} onChange={setActiveTab} items={tabItems} />

          <div className="mt-6">
            {activeTab === 'balance' ? (
              <div className="space-y-6">
                <Card className="border-0 shadow-sm">
                  <Row gutter={[24, 24]} align="middle">
                    <Col xs={24} sm={12} className="text-center sm:text-left">
                      <div>
                        <Text type="secondary" className="block mb-2">
                          可用余额
                        </Text>
                        {walletLoading ? (
                          <Spin size="large" />
                        ) : (
                          <>
                            <Title level={2} className="!mb-2">
                              {formatPrice(balance)}
                            </Title>
                            <Text type="secondary" className="text-sm">
                              冻结余额：{formatPrice(walletInfo?.frozenBalance || 0)}
                            </Text>
                          </>
                        )}
                      </div>
                    </Col>
                    <Col xs={24} sm={12} className="flex justify-center sm:justify-end">
                      <Button
                        type="primary"
                        size="large"
                        icon={<PlusOutlined />}
                        onClick={() => setRechargeModalVisible(true)}
                        className="w-full sm:w-auto"
                      >
                        充值
                      </Button>
                    </Col>
                  </Row>
                </Card>

                <Card className="border-0 shadow-sm">
                  <Title level={5} className="!mb-4">
                    <CreditCardOutlined className="mr-2" />
                    快捷充值
                  </Title>
                  <Row gutter={[16, 16]}>
                    {[50, 100, 200, 500, 1000, 2000].map((amount) => (
                      <Col xs={8} key={amount}>
                        <Button
                          className="w-full h-16 border-2"
                          onClick={() => setRechargeAmount(amount.toString())}
                          style={{
                            borderColor: rechargeAmount === amount.toString() ? '#1890ff' : '#d9d9d9',
                            color: rechargeAmount === amount.toString() ? '#1890ff' : '#333',
                          }}
                        >
                          {formatPrice(amount)}
                        </Button>
                      </Col>
                    ))}
                  </Row>
                </Card>

                <Card className="border-0 shadow-sm">
                  <Title level={5} className="!mb-4">
                    <HistoryOutlined className="mr-2" />
                    最近交易
                  </Title>
                  {transactionsLoading ? (
                    <Spin size="large" />
                  ) : transactions && transactions.length > 0 ? (
                    <List
                      dataSource={transactions.slice(0, 3)}
                      renderItem={renderTransaction}
                    />
                  ) : (
                    <Empty description="暂无交易记录" />
                  )}
                </Card>
              </div>
            ) : (
              transactionsLoading ? (
                <Spin size="large" />
              ) : transactions && transactions.length > 0 ? (
                <List
                  dataSource={transactions}
                  renderItem={renderTransaction}
                  className="mt-4"
                />
              ) : (
                <Empty description="暂无交易记录" />
              )
            )}
          </div>
        </Card>

        <Modal
          title="余额充值"
          open={rechargeModalVisible}
          onCancel={() => setRechargeModalVisible(false)}
          onOk={handleRecharge}
          confirmLoading={rechargeMutation.isPending}
        >
          <Form form={form} layout="vertical">
            <Form.Item
              name="amount"
              label="充值金额"
              rules={[
                { required: true, message: '请输入充值金额' },
                { pattern: /^\d+(\.\d{1,2})?$/, message: '请输入正确的金额格式' },
                { min: 0.01, message: '充值金额必须大于0' },
              ]}
              initialValue={rechargeAmount}
            >
              <Input
                prefix="¥"
                placeholder="请输入充值金额"
                type="number"
                step="0.01"
                min="0.01"
              />
            </Form.Item>
            <Form.Item label="充值方式">
              <div className="space-y-2">
                <div className="flex items-center p-3 border rounded-lg">
                  <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white mr-3">
                    <CreditCardOutlined />
                  </div>
                  <div>
                    <Text>支付宝</Text>
                  </div>
                </div>
                <div className="flex items-center p-3 border rounded-lg">
                  <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white mr-3">
                    <CreditCardOutlined />
                  </div>
                  <div>
                    <Text>微信支付</Text>
                  </div>
                </div>
              </div>
            </Form.Item>
          </Form>
        </Modal>
      </div>
    </MainLayout>
  );
};

export default WalletPage;
