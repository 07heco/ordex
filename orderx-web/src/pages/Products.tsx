import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Row, Col, Typography, Spin, Input, Select, Button, Breadcrumb } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { Link, useSearchParams } from 'react-router-dom';
import MainLayout from '../components/Layout/MainLayout';
import ProductList from '../components/Product/ProductList';
import { productApi, getCategories, getBrands } from '../api/product';
import type { Product } from '../types';

const { Title, Text } = Typography;
const { Option } = Select;

const Products: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [keyword, setKeyword] = useState(searchParams.get('keyword') || '');
  const [category, setCategory] = useState('');
  const [brand, setBrand] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);

  const { data: categoriesData } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const response = await getCategories();
      return response.data.data || [];
    },
  });

  const { data: brandsData } = useQuery({
    queryKey: ['brands'],
    queryFn: async () => {
      const response = await getBrands();
      return response.data.data || [];
    },
  });

  // 获取商品列表
  const { data: productsData, isLoading } = useQuery({
    queryKey: ['products', page, pageSize, keyword, category, brand, sortBy, searchParams.get('type')],
    queryFn: async () => {
      let response;
      const type = searchParams.get('type');
      if (type === 'flash-sale') {
        response = await productApi.getFlashSaleProducts();
      } else if (type === 'hot') {
        response = await productApi.getHotProducts();
      } else if (type === 'new') {
        response = await productApi.getNewProducts();
      } else if (keyword) {
        response = await productApi.searchProducts(keyword);
      } else if (category) {
        response = await productApi.getProductsByCategory(category);
      } else if (brand) {
        response = await productApi.getProductsByBrand(brand);
      } else {
        response = await productApi.getProducts(page, pageSize);
      }
      return response.data.data || [];
    },
    retry: 1,
  });

  const products = (productsData || []) as Product[];
  const total = products.length;

  const handlePageChange = (newPage: number, newPageSize: number) => {
    setPage(newPage);
    setPageSize(newPageSize);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearch = () => {
    setPage(1);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <MainLayout>
      <div className="bg-gray-50 min-h-screen pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6">
            <Breadcrumb separator="/">
              <Breadcrumb.Item>
                <Link to="/">首页</Link>
              </Breadcrumb.Item>
              <Breadcrumb.Item>
                {(() => {
                  const type = searchParams.get('type');
                  if (type === 'flash-sale') return '限时秒杀';
                  if (type === 'hot') return '热销爆款';
                  if (type === 'new') return '新品首发';
                  if (keyword) return `搜索: ${keyword}`;
                  return '商品列表';
                })()}
              </Breadcrumb.Item>
            </Breadcrumb>

            <div className="mt-6 mb-8">
              <Title level={2} className="!mb-2">
                {(() => {
                  const type = searchParams.get('type');
                  if (type === 'flash-sale') return '限时秒杀';
                  if (type === 'hot') return '热销爆款';
                  if (type === 'new') return '新品首发';
                  if (keyword) return `搜索结果: ${keyword}`;
                  return '商品列表';
                })()}
              </Title>
              <Text type="secondary">
                共找到 {total} 件商品
              </Text>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              <Row gutter={[16, 16]} align="middle">
                <Col xs={24} md={12} lg={10}>
                  <Input
                    placeholder="输入商品名称搜索"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    onKeyPress={handleKeyPress}
                    prefix={<SearchOutlined />}
                    suffix={
                      <Button type="primary" onClick={handleSearch}>
                        搜索
                      </Button>
                    }
                    className="!w-full"
                  />
                </Col>
                <Col xs={24} md={12} lg={14}>
                  <Row gutter={[16, 16]}>
                    <Col xs={24} sm={8}>
                      <Select
                        placeholder="选择分类"
                        value={category}
                        onChange={setCategory}
                        className="!w-full"
                      >
                        <Option value="">全部分类</Option>
                        {(categoriesData || []).map((cat: string) => (
                          <Option key={cat} value={cat}>{cat}</Option>
                        ))}
                      </Select>
                    </Col>
                    <Col xs={24} sm={8}>
                      <Select
                        placeholder="选择品牌"
                        value={brand}
                        onChange={setBrand}
                        className="!w-full"
                      >
                        <Option value="">全部品牌</Option>
                        {(brandsData || []).map((b: string) => (
                          <Option key={b} value={b}>{b}</Option>
                        ))}
                      </Select>
                    </Col>
                    <Col xs={24} sm={8}>
                      <Select
                        placeholder="排序方式"
                        value={sortBy}
                        onChange={setSortBy}
                        className="!w-full"
                      >
                        <Option value="">默认排序</Option>
                        <Option value="price_asc">价格从低到高</Option>
                        <Option value="price_desc">价格从高到低</Option>
                        <Option value="sales_desc">销量从高到低</Option>
                      </Select>
                    </Col>
                  </Row>
                </Col>
              </Row>
            </div>

            {isLoading ? (
              <div className="flex justify-center items-center py-20">
                <Spin size="large" tip="加载中..." />
              </div>
            ) : (
              <ProductList
                products={products}
                loading={isLoading}
                page={page}
                pageSize={pageSize}
                total={total}
                onPageChange={handlePageChange}
                type={searchParams.get('type') as 'flash-sale' | 'hot' | 'new' | undefined}
              />
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Products;