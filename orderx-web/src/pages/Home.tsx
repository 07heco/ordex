import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Carousel, Row, Col, Card, Typography, Tag, Spin, message, Button, Badge, Divider, Avatar, Tooltip, Progress } from 'antd';
import { 
  FireOutlined, 
  StarOutlined, 
  GiftOutlined, 
  ClockCircleOutlined, 
  ArrowRightOutlined,
  ThunderboltOutlined,
  ShopOutlined,
  HeartOutlined,
  ShoppingCartOutlined,
  CheckCircleOutlined,
  SafetyOutlined
} from '@ant-design/icons';

import { Link } from 'react-router-dom';
import MainLayout from '../components/Layout/MainLayout';
import ProductList from '../components/Product/ProductList';
import { productApi } from '../api/product';
import { couponApi } from '../api/coupon';
import { favoriteApi } from '../api/favorite';
import type { CouponTemplate } from '../types';
import { useUserStore } from '../store/userStore';

const { Title, Text } = Typography;

const bannerItems = [
  {
    id: 1,
    title: '春季焕新季',
    subtitle: '全场商品低至5折起，限时抢购',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&h=500&fit=crop',
    bgColor: 'from-pink-500 to-rose-600',
    buttonText: '立即抢购'
  },
  {
    id: 2,
    title: '数码狂欢节',
    subtitle: '最新数码产品，科技改变生活',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1600&h=500&fit=crop',
    bgColor: 'from-blue-500 to-indigo-600',
    buttonText: '探索数码'
  },
  {
    id: 3,
    title: '品质生活',
    subtitle: '精选好物，提升生活品质',
    image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=1600&h=500&fit=crop',
    bgColor: 'from-green-500 to-emerald-600',
    buttonText: '品质之选'
  },
  {
    id: 4,
    title: '限时秒杀',
    subtitle: '每日10点，爆款直降',
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1600&h=500&fit=crop',
    bgColor: 'from-orange-500 to-red-600',
    buttonText: '秒杀专区'
  },
];

const categories = [
  { id: 1, name: '手机', icon: '📱', count: 128, color: '#FF6B6B' },
  { id: 2, name: '电脑', icon: '💻', count: 86, color: '#4ECDC4' },
  { id: 3, name: '耳机', icon: '🎧', count: 156, color: '#45B7D1' },
  { id: 4, name: '平板', icon: '📲', count: 64, color: '#96CEB4' },
  { id: 5, name: '手表', icon: '⌚', count: 92, color: '#FFEAA7' },
  { id: 6, name: '配件', icon: '🔌', count: 245, color: '#DDA0DD' },
  { id: 7, name: '家电', icon: '📺', count: 78, color: '#98D8C8' },
  { id: 8, name: '美妆', icon: '💄', count: 189, color: '#F7DC6F' },
];

const brands = [
  { id: 1, name: 'Apple', logo: '🍎', color: '#000' },
  { id: 2, name: 'Samsung', logo: '📱', color: '#1428A0' },
  { id: 3, name: 'Sony', logo: '🎵', color: '#000' },
  { id: 4, name: 'Xiaomi', logo: '🧡', color: '#FF6900' },
  { id: 5, name: 'Huawei', logo: '🌹', color: '#CF0A2C' },
  { id: 6, name: 'Dell', logo: '💻', color: '#0076CE' },
];



const features = [
  { icon: <SafetyOutlined />, title: '正品保障', desc: '100%正品保证' },
  { icon: <ThunderboltOutlined />, title: '极速配送', desc: '24小时发货' },
  { icon: <CheckCircleOutlined />, title: '7天无理由', desc: '无忧退换货' },
  { icon: <ShopOutlined />, title: '品牌直营', desc: '官方授权' },
];

const Home: React.FC = () => {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const user = useUserStore((state) => state.user);
  const queryClient = useQueryClient();

  // 获取全部商品
  const { data: productsData, isLoading: productsLoading } = useQuery({
    queryKey: ['products', page, pageSize],
    queryFn: async () => {
      const response = await productApi.getProducts(page, pageSize);
      return response.data.data || [];
    },
    retry: 1,
  });

  // 获取热销爆款
  const { data: hotProducts, isLoading: hotLoading } = useQuery({
    queryKey: ['hotProducts'],
    queryFn: async () => {
      const response = await productApi.getHotProducts();
      return response.data.data || [];
    },
    retry: 1,
  });

  // 获取新品首发
  const { data: newProducts, isLoading: newLoading } = useQuery({
    queryKey: ['newProducts'],
    queryFn: async () => {
      const response = await productApi.getNewProducts();
      return response.data.data || [];
    },
    retry: 1,
  });

  // 获取限时秒杀
  const { data: flashSaleProducts, isLoading: flashLoading } = useQuery({
    queryKey: ['flashSaleProducts'],
    queryFn: async () => {
      const response = await productApi.getFlashSaleProducts();
      return response.data.data || [];
    },
    retry: 1,
  });

  // 获取可用优惠券模板
  const { data: couponTemplates, isLoading: couponLoading } = useQuery({
    queryKey: ['couponTemplates'],
    queryFn: async (): Promise<CouponTemplate[]> => {
      const response = await couponApi.getAvailableTemplates();
      return response.data.data || [];
    },
    retry: 1,
  });

  // 收藏商品
  const addFavoriteMutation = useMutation({
    mutationFn: async (productId: number) => {
      if (!user?.id) {
        message.error('请先登录');
        throw new Error('请先登录');
      }
      await favoriteApi.addFavorite(user.id, productId);
    },
    onSuccess: () => {
      message.success('收藏成功');
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
    },
    onError: () => {
      message.error('收藏失败');
    },
  });

  // 领取优惠券
  const receiveCouponMutation = useMutation({
    mutationFn: async (couponTemplateId: number) => {
      if (!user?.id) {
        message.error('请先登录');
        throw new Error('请先登录');
      }
      await couponApi.receiveCoupon(user.id, couponTemplateId);
    },
    onSuccess: () => {
      message.success('领取成功');
      queryClient.invalidateQueries({ queryKey: ['coupons'] });
    },
    onError: () => {
      message.error('领取失败');
    },
  });

  const products = productsData || [];
  const total = products.length;

  const handlePageChange = (newPage: number, newPageSize: number) => {
    setPage(newPage);
    setPageSize(newPageSize);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MainLayout>
      <div className="space-y-8 py-6">
            
            <Carousel 
              autoplay 
              className="rounded-2xl overflow-hidden shadow-xl"
              dotPosition="bottom"
              dots={{ className: 'custom-carousel-dots' }}
            >
              {bannerItems.map((item) => (
                <div key={item.id} className="relative">
                  <div
                    className={`h-64 md:h-80 lg:h-96 bg-gradient-to-r ${item.bgColor} relative overflow-hidden`}
                  >
                    <div className="absolute inset-0 opacity-20">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                      <div className="text-center px-4 max-w-3xl">
                        <div className="inline-block px-4 py-1 bg-white/20 rounded-full mb-4 text-sm font-medium backdrop-blur-sm">
                          限时特惠
                        </div>
                        <Title level={1} className="!text-white !mb-4 text-4xl md:text-6xl !font-extrabold tracking-tight">
                          {item.title}
                        </Title>
                        <Text className="!text-white/95 text-xl md:text-2xl !font-medium mb-8 block">
                          {item.subtitle}
                        </Text>
                        <Button 
                          type="primary" 
                          size="large" 
                          className="!bg-white !text-gray-800 !border-white hover:!bg-gray-100 hover:!text-gray-900 !h-12 !px-8 !text-lg !font-semibold rounded-xl shadow-lg"
                          icon={<ShoppingCartOutlined />}
                        >
                          {item.buttonText}
                        </Button>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/10 to-transparent"></div>
                  </div>
                </div>
              ))}
            </Carousel>

            <Row gutter={[16, 16]} className="mb-2">
              {features.map((feature, index) => (
                <Col key={index} xs={12} sm={6} md={6} lg={6}>
                  <Card 
                    bordered={false} 
                    className="shadow-sm rounded-xl hover:shadow-md transition-shadow duration-300 h-full"
                    bodyStyle={{ padding: '20px' }}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white text-xl">
                        {feature.icon}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-800 text-base">{feature.title}</div>
                        <div className="text-xs text-gray-500">{feature.desc}</div>
                      </div>
                    </div>
                  </Card>
                </Col>
              ))}
            </Row>

            <Card 
              className="shadow-lg rounded-2xl border-0 overflow-hidden"
              bodyStyle={{ padding: '28px' }}
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <Title level={4} className="!mb-1 !text-gray-800">热门分类</Title>
                  <Text type="secondary" className="text-sm">精选优质好物，等你来选</Text>
                </div>
                <Link to="/products" className="text-blue-600 hover:text-blue-700 flex items-center gap-1 font-medium">
                  全部 <ArrowRightOutlined />
                </Link>
              </div>
              <Row gutter={[20, 20]}>
                {categories.map((category) => (
                  <Col key={category.id} xs={6} sm={4} md={3} lg={3}>
                    <div 
                      className={`text-center p-5 rounded-2xl cursor-pointer transition-all duration-300 hover:scale-105 border-2 ${selectedCategory === category.id ? 'border-blue-500 bg-blue-50' : 'border-transparent bg-white hover:bg-gray-50'}`}
                      onClick={() => setSelectedCategory(category.id)}
                    >
                      <div className="text-5xl mb-3">{category.icon}</div>
                      <div className="font-semibold text-gray-800 text-base mb-1">{category.name}</div>
                      <div className="text-xs text-gray-400 font-medium">{category.count}件</div>
                    </div>
                  </Col>
                ))}
              </Row>
            </Card>

            <Card 
              className="shadow-lg rounded-2xl border-0 overflow-hidden bg-gradient-to-br from-red-50 to-orange-50"
              bodyStyle={{ padding: '0' }}
            >
              <div className="p-6 pb-0">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center">
                      <ThunderboltOutlined className="text-white text-xl" />
                    </div>
                    <div>
                      <Title level={4} className="!mb-0 !text-gray-800">限时秒杀</Title>
                      <Text type="secondary" className="text-xs">限时优惠，手慢无</Text>
                    </div>
                    <div className="ml-4 flex items-center gap-2 bg-red-500 text-white px-3 py-1 rounded-lg">
                      <ClockCircleOutlined />
                      <span className="font-mono font-bold">02:34:56</span>
                    </div>
                  </div>
                  <Link to="/products?type=flash-sale" className="text-red-600 hover:text-red-700 flex items-center gap-1 font-medium">
                    更多秒杀 <ArrowRightOutlined />
                  </Link>
                </div>
              </div>
              <div className="p-6 pt-2">
                {flashLoading ? (
                  <div className="flex justify-center items-center py-10">
                    <Spin size="large" tip="加载中..." />
                  </div>
                ) : (
                  <Row gutter={[16, 16]}>
                    {flashSaleProducts?.map((product) => (
                      <Col key={product.id} xs={12} sm={6} md={6} lg={6}>
                        <Card 
                          hoverable
                          className="shadow-sm rounded-xl border-0 transition-all duration-300 hover:shadow-lg overflow-hidden"
                          bodyStyle={{ padding: '16px' }}
                        >
                          <div className="relative">
                            <img
                              alt={product.productName || '秒杀商品'}
                              src={product.imageUrl || '/placeholder.png'}
                              className="w-full h-36 object-cover rounded-lg mb-3"
                            />
                            <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
                              秒杀
                            </div>
                          </div>
                          <div className="font-semibold text-gray-800 truncate mb-2">{product.productName || '商品名称'}</div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xl font-extrabold text-red-500">¥{product.flashSalePrice || 0}</span>
                            <span className="text-sm text-gray-400 line-through">¥{product.originalPrice || 0}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <Progress 
                              percent={(product.sold / (product.sold + product.stock)) * 100} 
                              size="small" 
                              strokeColor="#ef4444"
                              trailColor="#fee2e2"
                              showInfo={false}
                              className="!w-24"
                            />
                            <Text type="secondary" className="text-xs">已抢{product.sold || 0}%</Text>
                          </div>
                        </Card>
                      </Col>
                    ))}
                  </Row>
                )}
              </div>
            </Card>

            <Row gutter={[24, 24]}>
              <Col xs={24} lg={16}>
                <Card 
                  className="shadow-lg rounded-2xl border-0 h-full"
                  bodyStyle={{ padding: '28px' }}
                  title={
                    <div className="flex items-center gap-3">
                      <FireOutlined className="text-red-500 text-2xl" />
                      <div>
                        <Title level={4} className="!mb-0 !text-gray-800">热销爆款</Title>
                        <Text type="secondary" className="text-xs">销量TOP榜单</Text>
                      </div>
                    </div>
                  }
                  extra={
                    <Link to="/products" className="text-blue-600 hover:text-blue-700 flex items-center gap-1 font-medium">
                      查看更多 <ArrowRightOutlined />
                    </Link>
                  }
                >
                  <Row gutter={[16, 16]}>
                    {hotLoading ? (
                      <div className="col-span-24 flex justify-center items-center py-10">
                        <Spin size="large" tip="加载中..." />
                      </div>
                    ) : (
                      hotProducts?.map((product, index) => (
                        <Col key={product.id} xs={12} sm={8} md={8} lg={8}>
                          <Link to={`/product/${product.id}`} className="relative group block">
                            <Badge.Ribbon text={index < 3 ? `TOP ${index + 1}` : 'HOT'} color={index < 3 ? 'red' : 'orange'}>
                              <Card
                                hoverable
                                className="h-full transition-all duration-300 group-hover:shadow-xl border-0 rounded-xl"
                                cover={
                                  <div className="relative overflow-hidden">
                                    <img
                                      alt={product.productName}
                                      src={product.imageUrl}
                                      className="h-44 object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    {product.isNew && (
                                      <Tag color="green" className="absolute top-3 left-3 font-medium">新品首发</Tag>
                                    )}
                                    <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                  </div>
                                }
                                bodyStyle={{ padding: '16px' }}
                              >
                                <div className="truncate text-base font-semibold text-gray-800 mb-2">
                                  {product.productName}
                                </div>
                                <div className="truncate text-xs text-gray-500 mb-3 h-8">
                                  {product.description}
                                </div>
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <span className="text-lg font-extrabold text-red-500">
                                      ¥{product.price?.toFixed(2) || '0.00'}
                                    </span>
                                    {product.originalPrice && (
                                      <span className="text-sm text-gray-400 line-through">
                                        ¥{product.originalPrice?.toFixed(2) || '0.00'}
                                      </span>
                                    )}
                                  </div>
                                  <Tooltip title="加入收藏">
                                    <Button 
                                      type="text" 
                                      icon={<HeartOutlined />} 
                                      className="text-gray-400 hover:text-red-500"
                                      onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        addFavoriteMutation.mutate(product.id);
                                      }}
                                    />
                                  </Tooltip>
                                </div>
                              </Card>
                            </Badge.Ribbon>
                          </Link>
                        </Col>
                      ))
                    )}
                  </Row>
                </Card>
              </Col>
              
              <Col xs={24} lg={8}>
                <Card 
                  className="shadow-lg rounded-2xl border-0 h-full"
                  bodyStyle={{ padding: '28px' }}
                  title={
                    <div className="flex items-center gap-3">
                      <ShopOutlined className="text-blue-500 text-2xl" />
                      <div>
                        <Title level={4} className="!mb-0 !text-gray-800">品牌专区</Title>
                        <Text type="secondary" className="text-xs">官方正品保障</Text>
                      </div>
                    </div>
                  }
                >
                  <Row gutter={[16, 16]}>
                    {brands.map((brand) => (
                      <Col key={brand.id} xs={12} sm={12} md={12} lg={12}>
                        <Card 
                          hoverable
                          className="shadow-sm rounded-xl border-0 transition-all duration-300 hover:shadow-md"
                          bodyStyle={{ padding: '20px' }}
                        >
                          <div className="flex items-center gap-4">
                            <Avatar size={48} style={{ backgroundColor: brand.color, fontSize: '20px' }}>
                              {brand.logo}
                            </Avatar>
                            <div>
                              <div className="font-semibold text-gray-800 text-lg">{brand.name}</div>
                              <Text type="secondary" className="text-xs">官方直营</Text>
                            </div>
                          </div>
                        </Card>
                      </Col>
                    ))}
                  </Row>
                  
                  <Divider className="my-6" />
                  
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 border border-purple-100">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <GiftOutlined className="text-purple-500 text-xl" />
                        <span className="font-bold text-purple-800 text-lg">优惠专区</span>
                      </div>
                    </div>
                    {couponLoading ? (
                      <div className="flex justify-center items-center py-6">
                        <Spin size="small" tip="加载中..." />
                      </div>
                    ) : (
                      couponTemplates?.slice(0, 2).map((template) => (
                        <div key={template.id} className="mb-4 pb-4 border-b border-purple-100 last:border-0 last:mb-0 last:pb-0">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-semibold text-gray-800">{template.name}</span>
                            <Tag color={template.type === 'cash' ? 'red' : 'blue'}>{template.type === 'cash' ? '现金券' : '折扣券'}</Tag>
                          </div>
                          <div className="text-2xl font-extrabold text-purple-600 mb-2">
                            {template.type === 'cash' ? `¥${template.value}` : `${template.value * 10}折`}
                          </div>
                          <Text type="secondary" className="text-sm block mb-3">
                            {template.minOrderAmount > 0 ? `满¥${template.minOrderAmount}可用` : '无门槛使用'}
                          </Text>
                          <Button 
                            type="primary" 
                            block 
                            className="bg-purple-500 border-purple-500 hover:bg-purple-600 hover:border-purple-600"
                            onClick={() => receiveCouponMutation.mutate(template.id)}
                          >
                            立即领取
                          </Button>
                        </div>
                      ))
                    )}
                  </div>
                </Card>
              </Col>
            </Row>

            <Card 
              className="shadow-lg rounded-2xl border-0"
              bodyStyle={{ padding: '28px' }}
              title={
                <div className="flex items-center gap-3">
                  <StarOutlined className="text-blue-500 text-2xl" />
                  <div>
                    <Title level={4} className="!mb-0 !text-gray-800">新品首发</Title>
                    <Text type="secondary" className="text-xs">抢先体验最新款</Text>
                  </div>
                </div>
              }
              extra={
                <Link to="/products" className="text-blue-600 hover:text-blue-700 flex items-center gap-1 font-medium">
                  查看更多 <ArrowRightOutlined />
                </Link>
              }
            >
              <Row gutter={[20, 20]}>
                {newLoading ? (
                  <div className="col-span-24 flex justify-center items-center py-10">
                    <Spin size="large" tip="加载中..." />
                  </div>
                ) : (
                  newProducts?.map((product) => (
                    <Col key={product.id} xs={12} sm={8} md={6} lg={4}>
                      <Link to={`/product/${product.id}`} className="relative group block">
                        <Card
                          hoverable
                          className="h-full transition-all duration-300 group-hover:shadow-xl border-0 rounded-xl overflow-hidden"
                          cover={
                            <div className="relative overflow-hidden">
                              <img
                                alt={product.productName}
                                src={product.imageUrl}
                                className="h-52 object-cover transition-transform duration-500 group-hover:scale-110"
                              />
                              <div className="absolute top-3 left-3">
                                <Tag color="blue" className="font-medium px-3 py-1">新品</Tag>
                              </div>
                              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                                <Button 
                                  type="primary" 
                                  block 
                                  className="mx-4 mb-4 bg-white text-gray-800 border-white hover:bg-gray-100"
                                  icon={<ShoppingCartOutlined />}
                                >
                                  加入购物车
                                </Button>
                              </div>
                            </div>
                          }
                          bodyStyle={{ padding: '18px' }}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="truncate text-base font-semibold text-gray-800 flex-1">
                              {product.productName}
                            </div>
                            <Tooltip title="加入收藏">
                              <Button 
                                type="text" 
                                icon={<HeartOutlined />} 
                                className="text-gray-400 hover:text-red-500"
                                size="small"
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  addFavoriteMutation.mutate(product.id);
                                }}
                              />
                            </Tooltip>
                          </div>
                          <div className="text-xs text-gray-500 mb-3 truncate">
                            {product.brand} · {product.category}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xl font-extrabold text-blue-600">
                              ¥{product.price?.toFixed(2) || '0.00'}
                            </span>
                            {product.originalPrice && (
                              <span className="text-sm text-gray-400 line-through">
                                ¥{product.originalPrice?.toFixed(2) || '0.00'}
                              </span>
                            )}
                          </div>
                        </Card>
                      </Link>
                    </Col>
                  ))
                )}
              </Row>
            </Card>

            <Card 
              title={
                <div className="text-center">
                  <Title level={4} className="!mb-1 !text-gray-800">全部商品</Title>
                  <Text type="secondary">
                    共 {total} 件商品
                  </Text>
                </div>
              }
              className="shadow-lg rounded-2xl border-0"
              bodyStyle={{ padding: '24px' }}
            >
              {productsLoading ? (
                <div className="flex justify-center items-center py-20">
                  <Spin size="large" tip="加载中..." />
                </div>
              ) : (
                <ProductList
                  products={products}
                  loading={productsLoading}
                  page={page}
                  pageSize={pageSize}
                  total={total}
                  onPageChange={handlePageChange}
                />
              )}
            </Card>
          </div>
    </MainLayout>
  );
};

export default Home;
