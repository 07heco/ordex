import React from 'react';
import { Form, Select, InputNumber, Button, Space } from 'antd';
import { FilterOutlined, ReloadOutlined } from '@ant-design/icons';

export interface ProductFilterValues {
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: string;
}

interface CategoryOption {
  value: string;
  label: string;
}

interface BrandOption {
  value: string;
  label: string;
}

interface ProductFilterProps {
  categories?: CategoryOption[];
  brands?: BrandOption[];
  onFilter?: (values: ProductFilterValues) => void;
  onReset?: () => void;
  initialValues?: ProductFilterValues;
}

const sortOptions = [
  { value: 'default', label: '默认排序' },
  { value: 'price_asc', label: '价格从低到高' },
  { value: 'price_desc', label: '价格从高到低' },
  { value: 'newest', label: '最新上架' },
  { value: 'sales', label: '销量优先' },
];

const defaultCategories: CategoryOption[] = [
  { value: 'electronics', label: '电子产品' },
  { value: 'clothing', label: '服装' },
  { value: 'food', label: '食品' },
  { value: 'home', label: '家居' },
  { value: 'beauty', label: '美妆' },
  { value: 'sports', label: '运动' },
];

const defaultBrands: BrandOption[] = [
  { value: 'apple', label: 'Apple' },
  { value: 'samsung', label: 'Samsung' },
  { value: 'huawei', label: '华为' },
  { value: 'xiaomi', label: '小米' },
  { value: 'nike', label: 'Nike' },
  { value: 'adidas', label: 'Adidas' },
];

const ProductFilter: React.FC<ProductFilterProps> = ({
  categories = defaultCategories,
  brands = defaultBrands,
  onFilter,
  onReset,
  initialValues,
}) => {
  const [form] = Form.useForm();

  const handleSubmit = (values: ProductFilterValues) => {
    const filterValues: ProductFilterValues = {
      ...values,
      sortBy: values.sortBy || 'default',
    };
    onFilter?.(filterValues);
  };

  const handleReset = () => {
    form.resetFields();
    onReset?.();
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
      <Form
        form={form}
        layout="inline"
        initialValues={initialValues || { sortBy: 'default' }}
        onFinish={handleSubmit}
        className="flex flex-wrap gap-4"
      >
        <Form.Item name="category" label="分类" className="min-w-[150px]">
          <Select
            placeholder="全部分类"
            allowClear
            options={categories}
            style={{ width: 140 }}
          />
        </Form.Item>

        <Form.Item name="brand" label="品牌" className="min-w-[150px]">
          <Select
            placeholder="全部品牌"
            allowClear
            options={brands}
            style={{ width: 140 }}
          />
        </Form.Item>

        <Form.Item label="价格区间" className="min-w-[280px]">
          <Space>
            <Form.Item name="minPrice" noStyle>
              <InputNumber
                placeholder="最低价"
                min={0}
                precision={2}
                style={{ width: 100 }}
              />
            </Form.Item>
            <span>-</span>
            <Form.Item name="maxPrice" noStyle>
              <InputNumber
                placeholder="最高价"
                min={0}
                precision={2}
                style={{ width: 100 }}
              />
            </Form.Item>
          </Space>
        </Form.Item>

        <Form.Item name="sortBy" label="排序" className="min-w-[150px]">
          <Select
            options={sortOptions}
            style={{ width: 140 }}
          />
        </Form.Item>

        <Form.Item className="ml-auto">
          <Space>
            <Button
              type="primary"
              htmlType="submit"
              icon={<FilterOutlined />}
            >
              筛选
            </Button>
            <Button
              icon={<ReloadOutlined />}
              onClick={handleReset}
            >
              重置
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </div>
  );
};

export default ProductFilter;
