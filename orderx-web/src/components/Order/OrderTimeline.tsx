import React from 'react';
import { Steps } from 'antd';
import {
  ClockCircleOutlined,
  CarOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ShoppingOutlined,
} from '@ant-design/icons';
import type { Order } from '../../types';

interface OrderTimelineProps {
  order: Order;
}

const OrderTimeline: React.FC<OrderTimelineProps> = ({ order }) => {
  const getStatusStep = (status: number): number => {
    switch (status) {
      case 0:
        return 0;
      case 1:
        return 1;
      case 2:
        return 2;
      case 3:
        return 3;
      case 4:
        return -1;
      default:
        return 0;
    }
  };

  const currentStep = getStatusStep(order.orderStatus);

  if (order.orderStatus === 4) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="text-center">
          <CloseCircleOutlined className="text-4xl text-gray-400 mb-2" />
          <div className="text-lg text-gray-500">订单已取消</div>
        </div>
      </div>
    );
  }

  const steps = [
    {
      title: '提交订单',
      description: '订单已创建',
      icon: <ShoppingOutlined />,
    },
    {
      title: '等待付款',
      description: '请尽快完成支付',
      icon: <ClockCircleOutlined />,
    },
    {
      title: '等待发货',
      description: '商家正在准备发货',
      icon: <CarOutlined />,
    },
    {
      title: '等待收货',
      description: '商品正在配送中',
      icon: <CarOutlined />,
    },
    {
      title: '交易完成',
      description: '感谢您的购买',
      icon: <CheckCircleOutlined />,
    },
  ];

  return (
    <Steps
      current={currentStep}
      items={steps}
      className="px-4 sm:px-8 py-6"
      responsive
      size="small"
    />
  );
};

export default OrderTimeline;
