import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Layout, Menu, Avatar, Card, Typography } from 'antd';
import {
  UserOutlined,
  OrderedListOutlined,
  TagOutlined,
  SettingOutlined,
  WalletOutlined,
  HeartOutlined,
  HistoryOutlined,
} from '@ant-design/icons';
import { useUserStore } from '../../store/userStore';

const { Sider: AntSider } = Layout;
const { Text } = Typography;

interface SidebarProps {
  collapsed?: boolean;
  onCollapse?: (collapsed: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed = false, onCollapse }) => {
  const location = useLocation();
  const { user } = useUserStore();
  const [selectedKey, setSelectedKey] = useState('profile');

  useEffect(() => {
    const path = location.pathname;
    if (path.includes('/user/profile')) {
      setSelectedKey('profile');
    } else if (path.includes('/user/orders')) {
      setSelectedKey('orders');
    } else if (path.includes('/user/coupons')) {
      setSelectedKey('coupons');
    } else if (path.includes('/user/settings')) {
      setSelectedKey('settings');
    } else if (path.includes('/wallet')) {
      setSelectedKey('wallet');
    } else if (path.includes('/favorites')) {
      setSelectedKey('favorites');
    } else if (path.includes('/history')) {
      setSelectedKey('history');
    }
  }, [location.pathname]);

  const menuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: <Link to="/user/profile">个人信息</Link>,
    },
    {
      key: 'wallet',
      icon: <WalletOutlined />,
      label: <Link to="/wallet">我的钱包</Link>,
    },
    {
      key: 'orders',
      icon: <OrderedListOutlined />,
      label: <Link to="/user/orders">我的订单</Link>,
    },
    {
      key: 'coupons',
      icon: <TagOutlined />,
      label: <Link to="/user/coupons">我的优惠券</Link>,
    },
    {
      key: 'favorites',
      icon: <HeartOutlined />,
      label: <Link to="/favorites">我的收藏</Link>,
    },
    {
      key: 'history',
      icon: <HistoryOutlined />,
      label: <Link to="/history">浏览历史</Link>,
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: <Link to="/user/settings">账户设置</Link>,
    },
  ];

  return (
    <AntSider
      trigger={null}
      collapsible
      collapsed={collapsed}
      onCollapse={onCollapse}
      breakpoint="lg"
      collapsedWidth={80}
      className="bg-white shadow-sm min-h-screen"
      width={240}
    >
      <div className="p-4">
        <Card
          className="mb-4 border-none shadow-none bg-gradient-to-br from-blue-50 to-purple-50"
          bodyStyle={{ padding: collapsed ? '12px 8px' : '16px' }}
        >
          <div className={`flex ${collapsed ? 'flex-col items-center' : 'items-center'}`}>
            <Avatar
              size={collapsed ? 40 : 56}
              icon={<UserOutlined />}
              src={user?.avatar}
              className="bg-gradient-to-br from-blue-500 to-purple-600 mb-2"
            />
            {!collapsed && (
              <div className="ml-3 overflow-hidden">
                <Text strong className="block text-gray-800 truncate">
                  {user?.username || '用户'}
                </Text>
                <Text type="secondary" className="text-xs block truncate">
                  {user?.email || '未设置邮箱'}
                </Text>
              </div>
            )}
          </div>
        </Card>
      </div>

      <Menu
        mode="inline"
        selectedKeys={[selectedKey]}
        items={menuItems}
        className="border-none"
        style={{ borderRight: 0 }}
      />
    </AntSider>
  );
};

export default Sidebar;
