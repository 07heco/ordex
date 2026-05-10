import React, { useState } from 'react';
import { Card, Tabs, Badge, Spin, Typography, Tag, Empty } from 'antd';
import { GiftOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { useQuery } from '@tanstack/react-query';
import MainLayout from '../components/Layout/MainLayout';
import { couponApi } from '../api/coupon';
import { useUserStore } from '../store/userStore';
import EmptyState from '../components/Common/EmptyState';
import type { Coupon } from '../types';
import dayjs from 'dayjs';

const { Title, Text } = Typography;

type CouponStatus = 'available' | 'used' | 'expired';

const CouponPage: React.FC = () => {
  const user = useUserStore((state) => state.user);
  const [activeTab, setActiveTab] = useState<CouponStatus>('available');

  const { data: coupons, isLoading } = useQuery({
    queryKey: ['coupons', user?.id],
    queryFn: async (): Promise<Coupon[]> => {
      if (!user?.id) return [];
      const response = await couponApi.getCouponsByUserId(user.id);
      return response.data.data || [];
    },
    enabled: !!user?.id,
  });

  const safeCoupons = Array.isArray(coupons) && coupons.length > 0 ? coupons : [];

  const formatPrice = (price: number) => {
    return `¥${price.toFixed(0)}`;
  };

  const formatDate = (date: string) => {
    return dayjs(date).format('YYYY-MM-DD');
  };

  const getCouponStatus = (coupon: Coupon): CouponStatus => {
    if (coupon.status === 'USED' || coupon.status === '已使用') return 'used';
    if (coupon.status === 'EXPIRED' || coupon.status === '已过期' || dayjs(coupon.updateTime).isBefore(dayjs())) return 'expired';
    return 'available';
  };

  const filteredCoupons = safeCoupons.filter((coupon) => {
    const status = getCouponStatus(coupon);
    return status === activeTab;
  });

  const getStatusCounts = () => {
    return safeCoupons.reduce(
      (acc, coupon) => {
        const status = getCouponStatus(coupon);
        acc[status]++;
        return acc;
      },
      { available: 0, used: 0, expired: 0 }
    );
  };

  const counts = getStatusCounts();

  const getCouponTypeLabel = (type: string) => {
    const types: Record<string, string> = {
      DISCOUNT: '折扣券',
      CASH: '现金券',
      SHIPPING: '运费券',
      折扣: '折扣券',
      满减: '满减券',
    };
    return types[type] || '优惠券';
  };

  const getCouponTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      DISCOUNT: 'purple',
      CASH: 'red',
      SHIPPING: 'blue',
      折扣: 'purple',
      满减: 'red',
    };
    return colors[type] || 'orange';
  };

  const renderCouponCard = (coupon: Coupon) => {
    const status = getCouponStatus(coupon);
    const isDisabled = status !== 'available';

    return (
      <Card
        key={coupon.id}
        className={`mb-4 ${isDisabled ? 'opacity-60' : ''}`}
        hoverable={!isDisabled}
      >
        <div className="flex">
          <div className="flex-shrink-0 w-28 h-28 bg-gradient-to-br from-red-500 to-orange-400 rounded-lg flex flex-col items-center justify-center text-white">
            <Text className="text-white text-xs mb-1">
              {getCouponTypeLabel(coupon.type)}
            </Text>
            <Title level={2} className="!text-white !mb-0">
              {formatPrice(coupon.value)}
            </Title>
            <Text className="text-white text-xs">优惠券</Text>
          </div>

          <div className="flex-1 ml-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <Title level={5} className="!mb-0">
                  {coupon.name}
                </Title>
                <Tag color={getCouponTypeColor(coupon.type)}>
                  {getCouponTypeLabel(coupon.type)}
                </Tag>
              </div>
              <Text type="secondary" className="text-sm">
                满 {formatPrice(coupon.minOrderAmount)} 可用
              </Text>
            </div>

            <div className="flex items-center justify-between mt-2">
              <div className="flex items-center text-gray-400 text-xs">
                <ClockCircleOutlined className="mr-1" />
                <span>
                  有效期至 {formatDate(coupon.updateTime)}
                </span>
              </div>
              {status === 'used' && (
                <Tag color="default">已使用</Tag>
              )}
              {status === 'expired' && (
                <Tag color="default">已过期</Tag>
              )}
              {status === 'available' && (
                <Tag color="green">可使用</Tag>
              )}
            </div>
          </div>
        </div>
      </Card>
    );
  };

  const tabItems = [
    {
      key: 'available',
      label: (
        <span>
          可用
          <Badge count={counts.available} className="ml-2" />
        </span>
      ),
    },
    {
      key: 'used',
      label: (
        <span>
          已使用
          <Badge count={counts.used} className="ml-2" />
        </span>
      ),
    },
    {
      key: 'expired',
      label: (
        <span>
          已过期
          <Badge count={counts.expired} className="ml-2" />
        </span>
      ),
    },
  ];

  if (isLoading) {
    return (
      <MainLayout showSidebar>
        <div className="flex justify-center items-center min-h-[400px]">
          <Spin size="large" />
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout showSidebar>
      <div className="max-w-4xl mx-auto">
        <Card className="mb-4">
          <div className="flex items-center justify-between">
            <Title level={4} className="!mb-0">
              <GiftOutlined className="mr-2" />
              我的优惠券
            </Title>
            <Text type="secondary">
              共 {safeCoupons.length} 张优惠券
            </Text>
          </div>
        </Card>

        <Card>
          <Tabs
            activeKey={activeTab}
            onChange={(key) => setActiveTab(key as CouponStatus)}
            items={tabItems}
          />

          <div className="mt-4">
            {filteredCoupons && filteredCoupons.length > 0 ? (
              filteredCoupons.map(renderCouponCard)
            ) : (
              <EmptyState
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description={
                  activeTab === 'available'
                    ? '暂无可用优惠券'
                    : activeTab === 'used'
                    ? '暂无已使用的优惠券'
                    : '暂无已过期的优惠券'
                }
              />
            )}
          </div>
        </Card>
      </div>
    </MainLayout>
  );
};

export default CouponPage;
