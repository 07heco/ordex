import { useEffect, useState } from 'react';
import { Card, Form, Input, Button, Avatar, Typography, Row, Col } from 'antd';
import { UserOutlined, MailOutlined, PhoneOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import MainLayout from '../components/Layout/MainLayout';
import { useUserStore } from '../store/userStore';
import { updateUser, changePassword } from '../api/user';
import { showSuccess, showError } from '../components/Common/Toast';
import type { UserUpdateDTO, ChangePasswordDTO } from '../types';

const { Title, Text } = Typography;

interface ProfileForm extends UserUpdateDTO {}

interface PasswordForm extends ChangePasswordDTO {
  confirmPassword: string;
}

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const { user, isLogin, setUser } = useUserStore();
  const [profileForm] = Form.useForm<ProfileForm>();
  const [passwordForm] = Form.useForm<PasswordForm>();
  const [profileLoading, setProfileLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);

  useEffect(() => {
    if (!isLogin) {
      navigate('/login', { replace: true });
    }
  }, [isLogin, navigate]);

  useEffect(() => {
    if (user) {
      profileForm.setFieldsValue({
        phone: user.phone,
        email: user.email,
      });
    }
  }, [user, profileForm]);

  const updateProfileMutation = useMutation({
    mutationFn: (data: UserUpdateDTO) => updateUser(user!.id, data),
    onSuccess: (response) => {
      const updatedUser = response.data.data;
      setUser(updatedUser);
      showSuccess('个人信息更新成功');
    },
    onError: (error: Error) => {
      showError(error.message || '更新失败，请稍后重试');
    },
    onSettled: () => {
      setProfileLoading(false);
    },
  });

  const changePasswordMutation = useMutation({
    mutationFn: (data: ChangePasswordDTO) => changePassword(user!.id, data),
    onSuccess: () => {
      showSuccess('密码修改成功');
      passwordForm.resetFields();
    },
    onError: (error: Error) => {
      showError(error.message || '密码修改失败，请检查原密码是否正确');
    },
    onSettled: () => {
      setPasswordLoading(false);
    },
  });

  const handleProfileSubmit = async (values: ProfileForm) => {
    setProfileLoading(true);
    updateProfileMutation.mutate(values);
  };

  const handlePasswordSubmit = async (values: PasswordForm) => {
    setPasswordLoading(true);
    const { confirmPassword, ...passwordData } = values;
    changePasswordMutation.mutate(passwordData);
  };

  if (!user) {
    return null;
  }

  return (
    <MainLayout showSidebar>
      <div className="space-y-6">
        <Card className="shadow-sm">
          <div className="text-center mb-6">
            <Avatar
              size={100}
              src={user.avatar}
              icon={<UserOutlined />}
              className="bg-blue-500 mb-4"
            />
            <Title level={3} className="mb-1">
              {user.username}
            </Title>
            <Text type="secondary">
              注册时间：{new Date(user.createTime).toLocaleDateString()}
            </Text>
          </div>
        </Card>

        <Card title="基本信息" className="shadow-sm">
          <Form
            form={profileForm}
            layout="vertical"
            onFinish={handleProfileSubmit}
            autoComplete="off"
          >
            <Row gutter={24}>
              <Col xs={24} md={12}>
                <Form.Item label="用户名">
                  <Input
                    value={user.username}
                    disabled
                    prefix={<UserOutlined className="text-gray-400" />}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item label="用户ID">
                  <Input value={user.id} disabled />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={24}>
              <Col xs={24} md={12}>
                <Form.Item
                  name="email"
                  label="邮箱"
                  rules={[
                    { type: 'email', message: '请输入有效的邮箱地址' },
                  ]}
                >
                  <Input
                    prefix={<MailOutlined className="text-gray-400" />}
                    placeholder="请输入邮箱"
                  />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  name="phone"
                  label="手机号"
                  rules={[
                    { required: true, message: '请输入手机号' },
                    { pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号' },
                  ]}
                >
                  <Input
                    prefix={<PhoneOutlined className="text-gray-400" />}
                    placeholder="请输入手机号"
                  />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                loading={profileLoading}
                size="large"
              >
                保存修改
              </Button>
            </Form.Item>
          </Form>
        </Card>

        <Card title="修改密码" className="shadow-sm">
          <Form
            form={passwordForm}
            layout="vertical"
            onFinish={handlePasswordSubmit}
            autoComplete="off"
          >
            <Form.Item
              name="oldPassword"
              label="原密码"
              rules={[
                { required: true, message: '请输入原密码' },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined className="text-gray-400" />}
                placeholder="请输入原密码"
              />
            </Form.Item>

            <Form.Item
              name="newPassword"
              label="新密码"
              rules={[
                { required: true, message: '请输入新密码' },
                { min: 6, message: '密码至少6个字符' },
                { max: 20, message: '密码最多20个字符' },
              ]}
              hasFeedback
            >
              <Input.Password
                prefix={<LockOutlined className="text-gray-400" />}
                placeholder="请输入新密码"
              />
            </Form.Item>

            <Form.Item
              name="confirmPassword"
              label="确认新密码"
              dependencies={['newPassword']}
              hasFeedback
              rules={[
                { required: true, message: '请确认新密码' },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('newPassword') === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error('两次输入的密码不一致'));
                  },
                }),
              ]}
            >
              <Input.Password
                prefix={<LockOutlined className="text-gray-400" />}
                placeholder="请确认新密码"
              />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                loading={passwordLoading}
                size="large"
              >
                修改密码
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </div>
    </MainLayout>
  );
};

export default Profile;
