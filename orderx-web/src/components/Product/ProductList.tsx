import React from 'react';
import { Row, Col, Pagination, Spin, Empty } from 'antd';
import ProductCard from './ProductCard';
import type { Product } from '../../types';

interface ProductListProps {
  products: Product[];
  loading?: boolean;
  page?: number;
  pageSize?: number;
  total?: number;
  onPageChange?: (page: number, pageSize: number) => void;
  type?: 'flash-sale' | 'hot' | 'new' | undefined;
}

const ProductList: React.FC<ProductListProps> = ({
  products,
  loading = false,
  page = 1,
  pageSize = 12,
  total = 0,
  onPageChange,
  type,
}) => {
  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Spin size="large" tip="加载中..." />
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="flex justify-center items-center py-20">
        <Empty
          description="暂无商品"
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        />
      </div>
    );
  }

  return (
    <div>
      <Row gutter={[16, 16]}>
        {products.map((product) => (
          <Col key={product.id} xs={24} sm={12} md={8} lg={6} xl={4}>
            <ProductCard product={product} isFlashSale={type === 'flash-sale'} />
          </Col>
        ))}
      </Row>
      {total > pageSize && (
        <div className="flex justify-center mt-8">
          <Pagination
            current={page}
            pageSize={pageSize}
            total={total}
            onChange={onPageChange}
            showSizeChanger
            showQuickJumper
            showTotal={(total) => `共 ${total} 件商品`}
            pageSizeOptions={['12', '24', '36', '48']}
          />
        </div>
      )}
    </div>
  );
};

export default ProductList;
