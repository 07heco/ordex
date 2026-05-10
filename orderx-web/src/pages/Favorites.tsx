import React, { useState } from 'react';
import {
  Card,
  Typography,
  Row,
  Col,
  Button,
  Empty,
  Checkbox,
  Popconfirm,
  message,
  Spin,
} from 'antd';
import {
  HeartOutlined,
  ShoppingCartOutlined,
  DeleteOutlined,
} from '@ant-design/icons';
import MainLayout from '../components/Layout/MainLayout';
import { useUserStore } from '../store/userStore';
import { useNavigate } from 'react-router-dom';
import { favoriteApi } from '../api/favorite';
import { productApi } from '../api/product';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

const { Title, Text } = Typography;

const FavoritesPage: React.FC = () => {
  const user = useUserStore((state) => state.user);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [selected, setSelected] = useState<number[]>([]);
  const [selectAll, setSelectAll] = useState(false);

  // 获取收藏列表
  const { data: favoriteList, isLoading: favoritesLoading } = useQuery({
    queryKey: ['favorites', user?.id],
    queryFn: async () => {
      const response = await favoriteApi.getFavorites(user!.id);
      const favorites = response.data.data;
      // 获取商品详情
      const productDetails = await Promise.all(
        favorites.map(async (fav: any) => {
          const productResponse = await productApi.getProductById(fav.productId);
          return {
            ...fav,
            ...productResponse.data.data,
          };
        })
      );
      return productDetails;
    },
    enabled: !!user?.id,
  });

  // 删除收藏
  const removeFavoriteMutation = useMutation({
    mutationFn: async (productId: number) => {
      await favoriteApi.removeFavorite(user!.id, productId);
    },
    onSuccess: () => {
      message.success('已移除收藏');
      queryClient.invalidateQueries({ queryKey: ['favorites', user?.id] });
    },
    onError: () => {
      message.error('移除收藏失败');
    },
  });

  const formatPrice = (price: number) => {
    return `¥${price.toFixed(2)}`;
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('zh-CN');
  };

  const handleSelect = (id: number) => {
    if (selected.includes(id)) {
      setSelected(selected.filter((item) => item !== id));
    } else {
      setSelected([...selected, id]);
    }
  };

  const handleSelectAll = () => {
    if (selectAll) {
      setSelected([]);
      setSelectAll(false);
    } else {
      setSelected(favoriteList?.map((item: any) => item.id) || []);
      setSelectAll(true);
    }
  };

  const handleDelete = (productId: number) => {
    removeFavoriteMutation.mutate(productId);
  };

  const handleDeleteSelected = async () => {
    const selectedItems = favoriteList?.filter((item: any) => selected.includes(item.id)) || [];
    for (const item of selectedItems) {
      await removeFavoriteMutation.mutateAsync(item.productId);
    }
    setSelected([]);
    setSelectAll(false);
  };

  const handleAddToCart = () => {
    message.success('已加入购物车');
  };

  const handleProductClick = (productId: number) => {
    navigate(`/product/${productId}`);
  };

  const favorites = favoriteList || [];

  return (
    <MainLayout showSidebar>
      <div className="max-w-6xl mx-auto">
        <Card className="mb-4">
          <div className="flex items-center justify-between">
            <Title level={4} className="!mb-0">
              <HeartOutlined className="mr-2 text-red-500" />
              我的收藏
            </Title>
            {!favoritesLoading && favorites.length > 0 && (
              <div className="flex items-center gap-4">
                <div className="flex items-center">
                  <Checkbox
                    checked={selectAll}
                    onChange={handleSelectAll}
                    className="mr-2"
                  >
                    全选
                  </Checkbox>
                  <Text type="secondary">
                    已选择 {selected.length} 项
                  </Text>
                </div>
                {selected.length > 0 && (
                  <Popconfirm
                    title="确定要删除选中的收藏吗？"
                    description="删除后无法恢复"
                    onConfirm={handleDeleteSelected}
                    okText="确定"
                    cancelText="取消"
                    okButtonProps={{ danger: true }}
                  >
                    <Button danger icon={<DeleteOutlined />}>
                      批量删除
                    </Button>
                  </Popconfirm>
                )}
              </div>
            )}
          </div>
        </Card>

        {favoritesLoading ? (
          <Card>
            <div className="flex justify-center items-center py-12">
              <Spin size="large" />
            </div>
          </Card>
        ) : favorites.length > 0 ? (
          <Row gutter={[16, 16]}>
            {favorites.map((item: any) => (
              <Col xs={24} sm={12} md={8} lg={6} key={item.id}>
                <Card
                  hoverable
                  className="border-0 shadow-sm transition-all duration-300 hover:shadow-md"
                  cover={
                    <div className="relative cursor-pointer" onClick={() => handleProductClick(item.productId)}>
                      <img
                        alt={item.productName}
                        src={item.imageUrl}
                        className="h-48 w-full object-cover"
                      />
                      <Checkbox
                        className="absolute top-2 right-2"
                        checked={selected.includes(item.id)}
                        onChange={() => handleSelect(item.id)}
                      />
                      <Popconfirm
                        title="确定要删除这个收藏吗？"
                        onConfirm={() => handleDelete(item.productId)}
                        okText="确定"
                        cancelText="取消"
                        okButtonProps={{ danger: true }}
                      >
                        <Button
                          type="text"
                          danger
                          icon={<DeleteOutlined />}
                          className="absolute top-2 left-2 bg-white/80 hover:bg-white rounded-full"
                          loading={removeFavoriteMutation.isPending}
                        />
                      </Popconfirm>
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
                      收藏于 {formatDate(item.createTime)}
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
              description="暂无收藏商品"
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

export default FavoritesPage;
