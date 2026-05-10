import React from 'react';
import { Card, Button, Image, Tag, Popconfirm, Space } from 'antd';
import {
  ClockCircleOutlined,
  CarOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  ShoppingOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import type { Order } from '../../types';

interface OrderCardProps {
  order: Order;
  onCancel?: (orderId: number) => void;
  onPay?: (orderId: number) => void;
  onConfirmReceipt?: (orderId: number) => void;
  loading?: boolean;
}

const STATUS_CONFIG: Record<number, { label: string; color: string; icon: React.ReactNode }> = {
  0: { label: '待付款', color: 'orange', icon: <ClockCircleOutlined /> },
  1: { label: '待发货', color: 'blue', icon: <ShoppingOutlined /> },
  2: { label: '待收货', color: 'cyan', icon: <CarOutlined /> },
  3: { label: '已完成', color: 'green', icon: <CheckCircleOutlined /> },
  4: { label: '已取消', color: 'default', icon: <CloseCircleOutlined /> },
};

const OrderCard: React.FC<OrderCardProps> = ({
  order,
  onCancel,
  onConfirmReceipt,
  loading = false,
}) => {
  const navigate = useNavigate();
  const statusConfig = STATUS_CONFIG[order.orderStatus] || STATUS_CONFIG[0];

  const formatPrice = (price: number) => `¥${price.toFixed(2)}`;

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleCardClick = () => {
    navigate(`/order/${order.id}`);
  };

  return (
    <Card className="mb-4 hover:shadow-md transition-shadow">
      <div className="flex flex-col">
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span>订单号: {order.orderNo}</span>
            <span className="hidden sm:inline">{formatDate(order.createTime)}</span>
          </div>
          <Tag color={statusConfig.color} icon={statusConfig.icon}>
            {statusConfig.label}
          </Tag>
        </div>

        <div
          className="py-4 cursor-pointer"
          onClick={handleCardClick}
        >
          <div className="space-y-3">
            {order.orderItems.slice(0, 3).map((item) => (
              <div key={item.id} className="flex items-center gap-4">
                <div className="w-16 h-16 flex-shrink-0 bg-gray-100 rounded overflow-hidden">
                  <Image
                    src="/placeholder.png"
                    alt={item.productName}
                    className="w-full h-full object-cover"
                    preview={false}
                    fallback="/placeholder.png"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-gray-800 truncate">
                    {item.productName}
                  </h4>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-sm text-gray-500">x{item.quantity}</span>
                    <span className="text-sm text-red-500">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            {order.orderItems.length > 3 && (
              <div className="text-sm text-gray-500 text-center">
                还有 {order.orderItems.length - 3} 件商品...
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pt-3 border-t border-gray-100 gap-3">
          <div className="text-sm">
            共 <span className="font-medium">{order.orderItems.length}</span> 件商品
            <span className="ml-4">
              实付: <span className="text-lg font-bold text-red-500">{formatPrice(order.totalAmount)}</span>
            </span>
          </div>
          <Space size="small" wrap>
            <Button onClick={handleCardClick}>
              查看详情
            </Button>
            {order.orderStatus === 0 && (
              <>
                <Popconfirm
                  title="确定要取消该订单吗？"
                  onConfirm={() => onCancel?.(order.id)}
                  okText="确定"
                  cancelText="取消"
                >
                  <Button loading={loading}>取消订单</Button>
                </Popconfirm>
                <Button
                  type="primary"
                  onClick={() => navigate(`/pay/${order.id}`)}
                >
                  立即付款
                </Button>
              </>
            )}
            {order.orderStatus === 2 && (
              <Popconfirm
                title="确定已收到商品吗？"
                onConfirm={() => onConfirmReceipt?.(order.id)}
                okText="确定"
                cancelText="取消"
              >
                <Button type="primary">确认收货</Button>
              </Popconfirm>
            )}
            {order.orderStatus === 3 && (
              <Button type="primary" ghost>
                再次购买
              </Button>
            )}
          </Space>
        </div>
      </div>
    </Card>
  );
};

export default OrderCard;
