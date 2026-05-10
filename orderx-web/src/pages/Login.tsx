import { useState } from 'react';
import { Form, Input, Button, Card, Typography, Space } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { login } from '../api/user';
import { useUserStore } from '../store/userStore';
import { showSuccess, showError } from '../components/Common/Toast';
import type { UserLoginDTO } from '../types';

const { Title, Text } = Typography;

interface LoginForm extends UserLoginDTO {}

const Login: React.FC = () => {
  const [form] = Form.useForm<LoginForm>();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { setUser, setToken } = useUserStore();

  const loginMutation = useMutation({
    mutationFn: (data: LoginForm) => login(data),
    onSuccess: (response) => {
      const { user, token } = response.data.data;
      setToken(token);
      setUser(user);
      showSuccess('登录成功');
      const from = (location.state as { from?: { pathname: string } })?.from?.pathname || '/';
      navigate(from, { replace: true });
    },
    onError: (error: Error) => {
      showError(error.message || '登录失败，请检查用户名和密码');
    },
    onSettled: () => {
      setLoading(false);
    },
  });

  const handleSubmit = async (values: LoginForm) => {
    setLoading(true);
    loginMutation.mutate(values);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <Card className="w-full max-w-md shadow-lg" bordered={false}>
        <Space direction="vertical" size="large" className="w-full">
          <div className="text-center">
            <Title level={2} className="mb-2">
              欢迎登录
            </Title>
            <Text type="secondary">OrderX 订单支付系统</Text>
          </div>

          <Form
            form={form}
            layout="vertical"
            onFinish={handleSubmit}
            autoComplete="off"
            size="large"
          >
            <Form.Item
              name="username"
              rules={[
                { required: true, message: '请输入用户名' },
                { min: 3, message: '用户名至少3个字符' },
                { max: 20, message: '用户名最多20个字符' },
              ]}
            >
              <Input
                prefix={<UserOutlined className="text-gray-400" />}
                placeholder="用户名"
                autoComplete="username"
              />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[
                { required: true, message: '请输入密码' },
                { min: 6, message: '密码至少6个字符' },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined className="text-gray-400" />}
                placeholder="密码"
                autoComplete="current-password"
              />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                block
                className="h-11"
              >
                登录
              </Button>
            </Form.Item>
          </Form>

          <div className="text-center">
            <Text type="secondary">
              还没有账号？{' '}
              <Link to="/register" className="text-blue-500 hover:text-blue-600">
                立即注册
              </Link>
            </Text>
          </div>
        </Space>
      </Card>
    </div>
  );
};

export default Login;
