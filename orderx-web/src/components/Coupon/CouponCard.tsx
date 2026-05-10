import React from 'react';
import { Card, Tag, Typography } from 'antd';
import { ClockCircleOutlined } from '@ant-design/icons';
import type { Coupon } from '../../types';
import dayjs from 'dayjs';

const { Title, Text } = Typography;

interface CouponCardProps {
  coupon: Coupon;
  disabled?: boolean;
  onClick?: () => void;
}

type CouponStatus = 'available' | 'used' | 'expired';

const CouponCard: React.FC<CouponCardProps> = ({ coupon, disabled = false, onClick }) => {
  const formatPrice = (price: number) => {
    return `¥${price.toFixed(0)}`;
  };

  const formatDate = (date: string) => {
    return dayjs(date).format('YYYY-MM-DD');
  };

  const getCouponStatus = (coupon: Coupon): CouponStatus => {
    if (coupon.status === 'USED') return 'used';
    if (coupon.status === 'EXPIRED' || dayjs(coupon.updateTime).isBefore(dayjs())) return 'expired';
    return 'available';
  };

  const getCouponTypeLabel = (type: string) => {
    const types: Record<string, string> = {
      DISCOUNT: '折扣券',
      CASH: '现金券',
      SHIPPING: '运费券',
    };
    return types[type] || '优惠券';
  };

  const getCouponTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      DISCOUNT: 'purple',
      CASH: 'red',
      SHIPPING: 'blue',
    };
    return colors[type] || 'orange';
  };

  const status = getCouponStatus(coupon);
  const isDisabled = disabled || status !== 'available';

  return (
    <Card
      className={`mb-4 transition-all ${isDisabled ? 'opacity-60' : 'hover:shadow-md cursor-pointer'}`}
      onClick={isDisabled ? undefined : onClick}
      hoverable={!isDisabled}
    >
      <div className="flex flex-col sm:flex-row">
        <div className="flex-shrink-0 w-full sm:w-28 h-24 sm:h-28 bg-gradient-to-br from-red-500 to-orange-400 rounded-lg flex flex-col items-center justify-center text-white mb-4 sm:mb-0 sm:mr-4">
          <Text className="text-white text-xs mb-1">
            {getCouponTypeLabel(coupon.type)}
          </Text>
          <Title level={2} className="!text-white !mb-0">
            {formatPrice(coupon.value)}
          </Title>
          <Text className="text-white text-xs">优惠券</Text>
        </div>

        <div className="flex-1 flex flex-col justify-between">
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

export default CouponCard;
