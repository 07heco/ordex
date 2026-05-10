import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Layout,
  Menu,
  Input,
  Badge,
  Dropdown,
  Avatar,
  Button,
  Drawer,
  Space,
} from 'antd';
import {
  ShoppingCartOutlined,
  UserOutlined,
  SearchOutlined,
  MenuOutlined,
  LogoutOutlined,
  ProfileOutlined,
  OrderedListOutlined,
  HomeOutlined,
  AppstoreOutlined,
  FileTextOutlined,
  TagOutlined,
} from '@ant-design/icons';
import { useUserStore } from '../../store/userStore';
import { useCartStore } from '../../store/cartStore';

const { Header: AntHeader } = Layout;

const Header: React.FC = () => {
  const navigate = useNavigate();
  const { user, isLogin, logout } = useUserStore();
  const { getTotalQuantity } = useCartStore();
  const [searchValue, setSearchValue] = useState('');
  const [mobileMenuVisible, setMobileMenuVisible] = useState(false);

  const cartCount = getTotalQuantity();

  const handleSearch = (value: string) => {
    if (value.trim()) {
      navigate(`/?keyword=${encodeURIComponent(value.trim())}`);
      setSearchValue('');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { key: 'home', label: <Link to="/">首页</Link>, icon: <HomeOutlined /> },
    { key: 'products', label: <Link to="/">商品</Link>, icon: <AppstoreOutlined /> },
    { key: 'orders', label: <Link to="/order">订单</Link>, icon: <FileTextOutlined /> },
    { key: 'coupons', label: <Link to="/coupon">优惠券</Link>, icon: <TagOutlined /> },
  ];

  const userMenuItems = [
    {
      key: 'profile',
      icon: <ProfileOutlined />,
      label: <Link to="/user/profile">个人信息</Link>,
    },
    {
      key: 'orders',
      icon: <OrderedListOutlined />,
      label: <Link to="/order">我的订单</Link>,
    },
    {
      key: 'coupons',
      icon: <TagOutlined />,
      label: <Link to="/coupon">我的优惠券</Link>,
    },
    {
      type: 'divider' as const,
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出登录',
      onClick: handleLogout,
    },
  ];

  const mobileNavItems = navItems.map((item) => ({
    key: item.key,
    label: item.label,
    icon: item.icon,
  }));

  return (
    <AntHeader className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm px-4 md:px-8 h-16">
      <div className="max-w-7xl mx-auto h-full flex items-center justify-between">
        <div className="flex items-center">
          <Link to="/" className="flex items-center mr-8">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
              <span className="text-white font-bold text-xl">O</span>
            </div>
            <span className="text-xl font-bold text-gray-800 hidden sm:block">
              OrderX
            </span>
          </Link>

          <nav className="hidden lg:flex items-center">
            <Menu
              mode="horizontal"
              items={navItems}
              className="border-none bg-transparent"
              style={{ minWidth: 300 }}
            />
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center">
            <Input.Search
              placeholder="搜索商品..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onSearch={handleSearch}
              prefix={<SearchOutlined className="text-gray-400" />}
              className="w-48 lg:w-64 h-9"
              allowClear
            />
          </div>

          <Link to="/cart" className="relative">
            <Badge count={cartCount} size="small" offset={[-2, 2]}>
              <ShoppingCartOutlined className="text-2xl text-gray-600 hover:text-blue-500 cursor-pointer transition-colors" />
            </Badge>
          </Link>

          {isLogin ? (
            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
              <div className="flex items-center cursor-pointer hover:bg-gray-100 rounded-full py-1 px-2 transition-colors">
                <Avatar
                  size="small"
                  icon={<UserOutlined />}
                  src={user?.avatar}
                  className="bg-blue-500"
                />
                <span className="ml-2 text-gray-700 hidden sm:block max-w-[100px] truncate">
                  {user?.username || '用户'}
                </span>
              </div>
            </Dropdown>
          ) : (
            <Space className="hidden sm:flex">
              <Button type="link" onClick={() => navigate('/login')}>
                登录
              </Button>
              <Button type="primary" onClick={() => navigate('/register')}>
                注册
              </Button>
            </Space>
          )}

          <Button
            type="text"
            icon={<MenuOutlined />}
            className="lg:hidden"
            onClick={() => setMobileMenuVisible(true)}
          />
        </div>
      </div>

      <Drawer
        title={
          <div className="flex items-center">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-2">
              <span className="text-white font-bold">O</span>
            </div>
            <span className="font-bold">OrderX</span>
          </div>
        }
        placement="right"
        onClose={() => setMobileMenuVisible(false)}
        open={mobileMenuVisible}
        width={280}
      >
        <div className="mb-4">
          <Input.Search
            placeholder="搜索商品..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onSearch={(value) => {
              handleSearch(value);
              setMobileMenuVisible(false);
            }}
            prefix={<SearchOutlined className="text-gray-400" />}
            allowClear
          />
        </div>

        <Menu
          mode="vertical"
          items={mobileNavItems}
          className="border-none"
          onClick={() => setMobileMenuVisible(false)}
        />

        {!isLogin && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <Space direction="vertical" className="w-full">
              <Button
                type="default"
                block
                onClick={() => {
                  navigate('/login');
                  setMobileMenuVisible(false);
                }}
              >
                登录
              </Button>
              <Button
                type="primary"
                block
                onClick={() => {
                  navigate('/register');
                  setMobileMenuVisible(false);
                }}
              >
                注册
              </Button>
            </Space>
          </div>
        )}

        {isLogin && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-center mb-4">
              <Avatar
                icon={<UserOutlined />}
                src={user?.avatar}
                className="bg-blue-500 mr-3"
              />
              <div>
                <div className="font-medium text-gray-800">
                  {user?.username || '用户'}
                </div>
                <div className="text-sm text-gray-500">{user?.email}</div>
              </div>
            </div>
            <Button
              type="default"
              block
              icon={<LogoutOutlined />}
              onClick={() => {
                handleLogout();
                setMobileMenuVisible(false);
              }}
            >
              退出登录
            </Button>
          </div>
        )}
      </Drawer>
    </AntHeader>
  );
};

export default Header;
