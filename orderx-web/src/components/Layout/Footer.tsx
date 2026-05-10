import { Link } from 'react-router-dom';
import { Layout, Row, Col, Divider } from 'antd';
import {
  GithubOutlined,
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
} from '@ant-design/icons';

const { Footer: AntFooter } = Layout;

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: '首页', path: '/' },
    { name: '商品列表', path: '/products' },
    { name: '我的订单', path: '/user/orders' },
    { name: '我的优惠券', path: '/user/coupons' },
  ];

  const helpLinks = [
    { name: '帮助中心', path: '/help' },
    { name: '售后服务', path: '/service' },
    { name: '隐私政策', path: '/privacy' },
    { name: '用户协议', path: '/terms' },
  ];

  return (
    <AntFooter className="bg-gray-900 text-gray-300 py-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <Row gutter={[32, 32]}>
          <Col xs={24} sm={12} lg={6}>
            <div className="mb-4">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-xl">O</span>
                </div>
                <span className="text-xl font-bold text-white">OrderX</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                OrderX 是一个现代化的分布式订单支付系统，为您提供安全、便捷的购物体验。
              </p>
            </div>
            <div className="flex gap-4 mt-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <GithubOutlined className="text-xl" />
              </a>
            </div>
          </Col>

          <Col xs={24} sm={12} lg={6}>
            <h3 className="text-white font-semibold text-lg mb-4">快速链接</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Col>

          <Col xs={24} sm={12} lg={6}>
            <h3 className="text-white font-semibold text-lg mb-4">帮助中心</h3>
            <ul className="space-y-2">
              {helpLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Col>

          <Col xs={24} sm={12} lg={6}>
            <h3 className="text-white font-semibold text-lg mb-4">联系我们</h3>
            <ul className="space-y-3">
              <li className="flex items-center text-gray-400 text-sm">
                <EnvironmentOutlined className="mr-2 text-blue-400" />
                <span>北京市朝阳区科技园区</span>
              </li>
              <li className="flex items-center text-gray-400 text-sm">
                <PhoneOutlined className="mr-2 text-blue-400" />
                <span>400-888-8888</span>
              </li>
              <li className="flex items-center text-gray-400 text-sm">
                <MailOutlined className="mr-2 text-blue-400" />
                <span>support@orderx.com</span>
              </li>
            </ul>
          </Col>
        </Row>

        <Divider className="bg-gray-700 my-8" />

        <div className="text-center text-gray-500 text-sm">
          <p>© {currentYear} OrderX 分布式订单支付系统. 保留所有权利.</p>
          <p className="mt-2">
            <Link to="/privacy" className="hover:text-gray-300 transition-colors">
              隐私政策
            </Link>
            <span className="mx-2">|</span>
            <Link to="/terms" className="hover:text-gray-300 transition-colors">
              用户协议
            </Link>
          </p>
        </div>
      </div>
    </AntFooter>
  );
};

export default Footer;
