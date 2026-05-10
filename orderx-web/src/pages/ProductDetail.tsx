import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  Row,
  Col,
  Card,
  Typography,
  Tag,
  Button,
  InputNumber,
  Divider,
  Spin,
  Result,
  Empty,
  Breadcrumb,
  Image,
  Tabs,
  Space,
  Tooltip,
  Badge,
} from 'antd';
import {
  ShoppingCartOutlined,
  ThunderboltOutlined,
  MinusOutlined,
  PlusOutlined,
  HomeOutlined,
  AppstoreOutlined,
  HeartOutlined,
  ShareAltOutlined,
  StarOutlined,
  StarFilled,
  CheckCircleOutlined,
  FireOutlined,
  GiftOutlined,
  TruckOutlined,
  SafetyOutlined,
} from '@ant-design/icons';
import MainLayout from '../components/Layout/MainLayout';
import ProductCard from '../components/Product/ProductCard';
import { useCartStore } from '../store/cartStore';
import { showSuccess, showWarning } from '../components/Common/Toast';
import { getProductById, getProducts } from '../api/product';
import type { Product } from '../types';

const { Title, Text, Paragraph } = Typography;

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const addItem = useCartStore((state) => state.addItem);
  const [quantity, setQuantity] = useState(1);
  const [currentImage, setCurrentImage] = useState(0);
  const [selectedSpec, setSelectedSpec] = useState<string>('默认规格');
  const [isFavorite, setIsFavorite] = useState(false);

  const productId = Number(id);

  const { data: product, isLoading, isError, error } = useQuery({
    queryKey: ['product', productId],
    queryFn: async () => {
      const response = await getProductById(productId);
      return response.data.data;
    },
    enabled: !!productId && !isNaN(productId),
  });

  const { data: allProducts } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const response = await getProducts(1, 20);
      return response.data.data || [];
    },
  });

  const getRelatedProducts = (): Product[] => {
    if (!product || !allProducts) return [];
    return allProducts
      .filter(
        (p: Product) =>
          p.id !== product.id &&
          (p.category === product.category || p.brand === product.brand)
      )
      .slice(0, 4);
  };

  const specs = ['默认规格'];

  const handleQuantityChange = (value: number | null) => {
    if (value === null) return;
    setQuantity(value);
  };

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleIncrease = () => {
    if (product && quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const handleAddToCart = () => {
    if (!product) return;

    if (product.stock <= 0) {
      showWarning('商品已售罄');
      return;
    }

    if (quantity > product.stock) {
      showWarning('库存不足');
      return;
    }

    addItem(product, quantity);
    showSuccess(`已添加 ${quantity} 件商品到购物车`);
  };

  const handleBuyNow = () => {
    if (!product) return;

    if (product.stock <= 0) {
      showWarning('商品已售罄');
      return;
    }

    if (quantity > product.stock) {
      showWarning('库存不足');
      return;
    }

    addItem(product, quantity);
    navigate('/cart');
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
    showSuccess(isFavorite ? '已取消收藏' : '已添加到收藏夹');
  };

  const shareProduct = () => {
    showSuccess('分享链接已复制到剪贴板');
  };

  const formatPrice = (price: number) => {
    return `¥${price.toFixed(2)}`;
  };

  const productImages = product?.imageUrl
    ? [product.imageUrl, product.imageUrl, product.imageUrl, product.imageUrl]
    : ['/placeholder.png', '/placeholder.png', '/placeholder.png', '/placeholder.png'];

  const tabItems = [
    {
      key: 'detail',
      label: '商品详情',
    },
    {
      key: 'qa',
      label: '商品问答',
    },
  ];

  const services = [
    { icon: <CheckCircleOutlined />, title: '正品保证', desc: '100%正品' },
    { icon: <TruckOutlined />, title: '7天无理由', desc: '退换无忧' },
    { icon: <GiftOutlined />, title: '顺丰包邮', desc: '满99元' },
    { icon: <SafetyOutlined />, title: '极速退款', desc: '48小时内' },
  ];

  if (isLoading) {
    return (
      <MainLayout>
        <div className="flex justify-center items-center py-40">
          <Spin size="large" tip="加载商品详情..." />
        </div>
      </MainLayout>
    );
  }

  if (isError) {
    return (
      <MainLayout>
        <Result
          status="error"
          title="加载失败"
          subTitle={(error as Error)?.message || '获取商品详情失败，请稍后重试'}
          extra={
            <Button type="primary" onClick={() => navigate('/')}>
              返回首页
            </Button>
          }
        />
      </MainLayout>
    );
  }

  if (!product) {
    return (
      <MainLayout>
        <Result
          status="404"
          title="商品不存在"
          subTitle="抱歉，您访问的商品不存在或已下架"
          extra={
            <Button type="primary" onClick={() => navigate('/')}>
              返回首页
            </Button>
          }
        />
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
          <Breadcrumb
            items={[
              {
                title: (
                  <Link to="/" className="flex items-center">
                    <HomeOutlined className="mr-1" />
                    首页
                  </Link>
                ),
              },
              {
                title: (
                  <Link to="/products" className="flex items-center">
                    <AppstoreOutlined className="mr-1" />
                    商品分类
                  </Link>
                ),
              },
              {
                title: product.category,
              },
              {
                title: product.productName,
              },
            ]}
          />

          <Card className="shadow-sm rounded-xl overflow-hidden border-0">
            <Row gutter={[48, 32]}>
              <Col xs={24} lg={10}>
                <div className="space-y-4">
                  <div className="relative bg-white rounded-xl overflow-hidden border border-gray-100">
                    {product.isHot && (
                      <Badge.Ribbon text="热销" color="red" className="absolute top-2 left-2 z-10">
                        <div className="hidden"></div>
                      </Badge.Ribbon>
                    )}
                    {product.isNew && (
                      <Badge.Ribbon text="新品" color="blue" className="absolute top-2 right-2 z-10">
                        <div className="hidden"></div>
                      </Badge.Ribbon>
                    )}
                    <Image.PreviewGroup>
                      <Image
                        src={productImages[currentImage]}
                        alt={product.productName}
                        className="w-full h-[400px] md:h-[500px] object-cover"
                        fallback="/placeholder.png"
                      />
                    </Image.PreviewGroup>
                  </div>
                  <div className="flex gap-3 overflow-x-auto pb-2">
                    {productImages.map((img, index) => (
                      <Tooltip key={index} title={`查看图片 ${index + 1}`}>
                        <div
                          className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden cursor-pointer border-2 transition-all duration-300 hover:shadow-lg ${
                            currentImage === index
                              ? 'border-blue-500 shadow-md'
                              : 'border-gray-100 hover:border-gray-300'
                          }`}
                          onClick={() => setCurrentImage(index)}
                        >
                          <img
                            src={img}
                            alt={`${product.productName} ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </Tooltip>
                    ))}
                  </div>
                </div>
              </Col>

              <Col xs={24} lg={14}>
                <div className="space-y-6">
                  <div>
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        {product.isHot && (
                          <Tag color="red" icon={<FireOutlined />} className="mb-2 mr-2">
                            爆款热销
                          </Tag>
                        )}
                        {product.isNew && (
                          <Tag color="blue" className="mb-2">
                            新品首发
                          </Tag>
                        )}
                        <Title level={2} className="!mb-2 !text-2xl !leading-snug">
                          {product.productName}
                        </Title>
                      </div>
                      <Space>
                        <Tooltip title={isFavorite ? '取消收藏' : '加入收藏'}>
                          <Button
                            shape="circle"
                            icon={isFavorite ? <StarFilled className="text-yellow-500" /> : <HeartOutlined />}
                            onClick={toggleFavorite}
                          />
                        </Tooltip>
                        <Tooltip title="分享商品">
                          <Button
                            shape="circle"
                            icon={<ShareAltOutlined />}
                            onClick={shareProduct}
                          />
                        </Tooltip>
                      </Space>
                    </div>
                    <Paragraph className="!mb-3 text-gray-500">
                      {product.description || '品质保证，值得信赖'}
                    </Paragraph>
                    <div className="flex flex-wrap gap-2">
                      <Tag color="blue">{product.brand}</Tag>
                      <Tag color="purple">{product.category}</Tag>
                    </div>
                  </div>

                  <Card className="!bg-gradient-to-r !from-red-50 !to-orange-50 !border-0 rounded-xl">
                    <div className="space-y-4">
                      <div className="flex items-baseline gap-3">
                        <Text className="text-gray-500 text-base">促销价</Text>
                        <Text className="text-red-500 text-4xl font-bold tracking-tight">
                          {formatPrice(product.price)}
                        </Text>
                        {product.originalPrice && product.originalPrice > product.price && (
                          <Text className="text-gray-400 line-through text-lg">
                            {formatPrice(product.originalPrice)}
                          </Text>
                        )}
                        {product.originalPrice && product.originalPrice > product.price && (
                          <Tag color="red" className="ml-2">
                            省{formatPrice(product.originalPrice - product.price)}
                          </Tag>
                        )}
                      </div>
                    </div>
                  </Card>

                  <div className="grid grid-cols-2 gap-4">
                    {services.map((service, index) => (
                      <div key={index} className="flex items-center gap-2 text-gray-600">
                        <span className="text-blue-500">{service.icon}</span>
                        <div>
                          <Text strong className="block">{service.title}</Text>
                          <Text className="text-xs text-gray-400">{service.desc}</Text>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Divider className="!my-4" />

                  <div className="space-y-4">
                    <div className="flex items-start">
                      <Text className="text-gray-500 w-20 pt-1">已选规格</Text>
                      <div className="flex-1">
                        <Text>{selectedSpec}</Text>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <Text className="text-gray-500 w-20 pt-1">选择规格</Text>
                      <div className="flex-1 flex flex-wrap gap-2">
                        {specs.map((spec) => (
                          <Button
                            key={spec}
                            type={selectedSpec === spec ? 'primary' : 'default'}
                            onClick={() => setSelectedSpec(spec)}
                            className={selectedSpec === spec ? 'border-blue-500' : ''}
                          >
                            {spec}
                          </Button>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Text className="text-gray-500 w-20">库存</Text>
                      <div className="flex items-center gap-2">
                        <Text strong className="text-lg">{product.stock}</Text>
                        <Text className="text-gray-400">件</Text>
                        {product.stock <= 10 && product.stock > 0 && (
                          <Tag color="orange">库存紧张</Tag>
                        )}
                        {product.stock <= 0 && (
                          <Tag color="red">已售罄</Tag>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Text className="text-gray-500 w-20 pt-1">购买数量</Text>
                      <div className="flex items-center gap-3">
                        <Button
                          icon={<MinusOutlined />}
                          onClick={handleDecrease}
                          disabled={quantity <= 1}
                          size="large"
                        />
                        <InputNumber
                          min={1}
                          max={product.stock}
                          value={quantity}
                          onChange={handleQuantityChange}
                          className="w-24 text-center"
                          size="large"
                        />
                        <Button
                          icon={<PlusOutlined />}
                          onClick={handleIncrease}
                          disabled={quantity >= product.stock}
                          size="large"
                        />
                        <Text className="text-gray-400">
                          库存 {product.stock} 件
                        </Text>
                      </div>
                    </div>
                  </div>

                  <Divider className="!my-4" />

                  <div className="flex gap-4 pt-2">
                    <Button
                      type="default"
                      size="large"
                      icon={<ShoppingCartOutlined />}
                      onClick={handleAddToCart}
                      disabled={product.stock <= 0}
                      className="flex-1 h-12 text-lg rounded-xl border-blue-500 text-blue-500 hover:text-blue-600 hover:border-blue-600"
                    >
                      加入购物车
                    </Button>
                    <Button
                      type="primary"
                      size="large"
                      danger
                      icon={<ThunderboltOutlined />}
                      onClick={handleBuyNow}
                      disabled={product.stock <= 0}
                      className="flex-1 h-12 text-lg rounded-xl bg-gradient-to-r from-red-500 to-orange-500 border-0"
                    >
                      立即购买
                    </Button>
                  </div>
                </div>
              </Col>
            </Row>
          </Card>

          <Row gutter={[24, 24]}>
            <Col xs={24} lg={18}>
              <Card className="shadow-sm rounded-xl border-0">
                <Tabs
                  defaultActiveKey="detail"
                  items={tabItems}
                  className="product-tabs"
                />
                <div className="pt-4">
                  {tabItems[0] && (
                    <div className="space-y-6">
                      <div>
                        <Title level={4} className="!mb-4">商品介绍</Title>
                        <Paragraph className="text-gray-600 leading-relaxed">
                          {product.description || '这是一款精心设计的商品，品质卓越，值得信赖。我们致力于为您提供最优质的产品和服务。'}
                        </Paragraph>
                      </div>
                      <div className="bg-gray-50 p-6 rounded-xl">
                        <Title level={5} className="!mb-4">商品参数</Title>
                        <Row gutter={[24, 16]}>
                          <Col xs={12} sm={8}>
                            <div className="flex items-center gap-2">
                              <Text className="text-gray-500">品牌：</Text>
                              <Text strong>{product.brand}</Text>
                            </div>
                          </Col>
                          <Col xs={12} sm={8}>
                            <div className="flex items-center gap-2">
                              <Text className="text-gray-500">分类：</Text>
                              <Text strong>{product.category}</Text>
                            </div>
                          </Col>
                          <Col xs={12} sm={8}>
                            <div className="flex items-center gap-2">
                              <Text className="text-gray-500">商品ID：</Text>
                              <Text strong>{product.id}</Text>
                            </div>
                          </Col>
                          <Col xs={12} sm={8}>
                            <div className="flex items-center gap-2">
                              <Text className="text-gray-500">库存：</Text>
                              <Text strong>{product.stock} 件</Text>
                            </div>
                          </Col>
                          <Col xs={12} sm={8}>
                            <div className="flex items-center gap-2">
                              <Text className="text-gray-500">价格：</Text>
                              <Text strong className="text-red-500">{formatPrice(product.price)}</Text>
                            </div>
                          </Col>
                        </Row>
                      </div>
                    </div>
                  )}
                  {tabItems[1] && (
                    <Empty description="暂无问答" />
                  )}
                </div>
              </Card>
            </Col>

            <Col xs={24} lg={6}>
              <Card
                title={
                  <div className="flex items-center gap-2">
                    <StarOutlined className="text-yellow-500" />
                    <span>猜你喜欢</span>
                  </div>
                }
                className="shadow-sm rounded-xl border-0 sticky top-6"
              >
                {getRelatedProducts().length > 0 ? (
                  <div className="space-y-4">
                    {getRelatedProducts().map((relatedProduct) => (
                      <div
                        key={relatedProduct.id}
                        className="flex gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                        onClick={() => navigate(`/product/${relatedProduct.id}`)}
                      >
                        <div className="w-20 h-20 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                          <Image
                            src={relatedProduct.imageUrl || '/placeholder.png'}
                            alt={relatedProduct.productName}
                            className="w-full h-full object-cover"
                            preview={false}
                            fallback="/placeholder.png"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <Text className="text-sm font-medium text-gray-800 line-clamp-2 block">
                            {relatedProduct.productName}
                          </Text>
                          <div className="mt-2">
                            <Text className="text-red-500 font-bold text-lg">
                              {formatPrice(relatedProduct.price)}
                            </Text>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <Empty description="暂无推荐" image={Empty.PRESENTED_IMAGE_SIMPLE} />
                )}
              </Card>
            </Col>
          </Row>

          {getRelatedProducts().length > 0 && (
            <Card
              title={
                <div className="flex items-center gap-2">
                  <GiftOutlined className="text-blue-500" />
                  <span>相关推荐</span>
                </div>
              }
              className="shadow-sm rounded-xl border-0"
            >
              <Row gutter={[16, 16]}>
                {getRelatedProducts().map((relatedProduct) => (
                  <Col key={relatedProduct.id} xs={12} sm={6} md={4} lg={3}>
                    <ProductCard product={relatedProduct} />
                  </Col>
                ))}
              </Row>
            </Card>
          )}
        </div>
      </div>
    </MainLayout>
  );
};

export default ProductDetail;
