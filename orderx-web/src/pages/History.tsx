import React from 'react';
import {
  Card,
  Typography,
  Row,
  Col,
  Button,
  Empty,
  Popconfirm,
  message,
  Spin,
} from 'antd';
import {
  HistoryOutlined,
  DeleteOutlined,
  ShoppingCartOutlined,
} from '@ant-design/icons';
import MainLayout from '../components/Layout/MainLayout';
import { useUserStore } from '../store/userStore';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { historyApi } from '../api/history';
import { productApi } from '../api/product';

const { Title, Text } = Typography;

const HistoryPage: React.FC = () => {
  const user = useUserStore((state) => state.user);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // 获取浏览历史列表
  const { data: historyList, isLoading: historyLoading } = useQuery({
    queryKey: ['history', user?.id],
    queryFn: async () => {
      const response = await historyApi.getBrowseHistory(user!.id);
      const history = response.data.data;
      // 获取商品详情
      const productDetails = await Promise.all(
        history.map(async (item: any) => {
          const productResponse = await productApi.getProductById(item.productId);
          return {
            ...item,
            ...productResponse.data.data,
          };
        })
      );
      return productDetails;
    },
    enabled: !!user?.id,
  });

  // 清空浏览历史
  const clearHistoryMutation = useMutation({
    mutationFn: async () => {
      await historyApi.clearBrowseHistory(user!.id);
    },
    onSuccess: () => {
      message.success('浏览历史已清空');
      queryClient.invalidateQueries({ queryKey: ['history', user?.id] });
    },
    onError: () => {
      message.error('清空浏览历史失败');
    },
  });

  const formatPrice = (price: number) => {
    return `¥${price.toFixed(2)}`;
  };

  const formatTime = (time: string) => {
    return new Date(time).toLocaleString('zh-CN');
  };

  const handleClearHistory = () => {
    clearHistoryMutation.mutate();
  };

  const handleProductClick = (productId: number) => {
    navigate(`/product/${productId}`);
  };

  const handleAddToCart = () => {
    message.success('已加入购物车');
  };

  const history = historyList || [];

  return (
    <MainLayout showSidebar>
      <div className="max-w-6xl mx-auto">
        <Card className="mb-4">
          <div className="flex items-center justify-between">
            <Title level={4} className="!mb-0">
              <HistoryOutlined className="mr-2 text-blue-500" />
              浏览历史
            </Title>
            {!historyLoading && history.length > 0 && (
              <Popconfirm
                title="确定要清空浏览历史吗？"
                description="清空后无法恢复"
                onConfirm={handleClearHistory}
                okText="确定"
                cancelText="取消"
                okButtonProps={{ danger: true }}
              >
                <Button danger icon={<DeleteOutlined />} loading={clearHistoryMutation.isPending}>
                  清空历史
                </Button>
              </Popconfirm>
            )}
          </div>
        </Card>

        {historyLoading ? (
          <Card>
            <div className="flex justify-center items-center py-12">
              <Spin size="large" />
            </div>
          </Card>
        ) : history.length > 0 ? (
          <Row gutter={[16, 16]}>
            {history.map((item: any) => (
              <Col xs={24} sm={12} md={8} lg={6} key={item.id}>
                <Card
                  hoverable
                  className="border-0 shadow-sm transition-all duration-300 hover:shadow-md"
                  cover={
                    <div className="cursor-pointer" onClick={() => handleProductClick(item.productId)}>
                      <img
                        alt={item.productName}
                        src={item.imageUrl}
                        className="h-48 w-full object-cover"
                      />
                    </div>
                  }
                >
                  <div className="cursor-pointer" onClick={() => handleProductClick(item.productId)}>
                    <div className="font-medium text-gray-800 mb-2 line-clamp-2 h-12">
                      {item.productName}
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded">
                        {item.brand}
                      </span>
                      <span className="text-xs bg-cyan-100 text-cyan-600 px-2 py-1 rounded">
                        {item.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-red-600 font-bold text-lg">
                        {formatPrice(item.price)}
                      </span>
                      {item.originalPrice > item.price && (
                        <span className="text-gray-400 text-sm line-through">
                          {formatPrice(item.originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <Text type="secondary" className="text-xs">
                      浏览于 {formatTime(item.browseTime)}
                    </Text>
                    <Button
                      type="primary"
                      icon={<ShoppingCartOutlined />}
                      onClick={() => handleAddToCart()}
                    >
                      加入购物车
                    </Button>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        ) : (
          <Card>
            <Empty
              description="暂无浏览历史"
              image={Empty.PRESENTED_IMAGE_SIMPLE}
            >
              <Button type="primary" onClick={() => navigate('/')}>
                去购物
              </Button>
            </Empty>
          </Card>
        )}
      </div>
    </MainLayout>
  );
};

export default HistoryPage;