import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button, Card, Space, Tabs, message, Spin } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import useAuthStore from '../stores/authStore';
import useThemeStore from '../stores/themeStore';
import '../styles/Auth.css';

export default function LoginPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { login, isLoading } = useAuthStore();
  const { isDark } = useThemeStore();
  const [form] = Form.useForm();
  const [activeRole, setActiveRole] = useState('student');

  const onFinish = async (values) => {
    try {
      await login(values.email, values.password);
      message.success(t('common.success'));
      navigate('/dashboard');
    } catch (error) {
      message.error(error.message || t('auth.error'));
    }
  };

  return (
    <div className={`auth-container ${isDark ? 'dark' : 'light'}`}>
      <div className="auth-wrapper">
        <div className="auth-content">
          <Card className="auth-card" bordered={false}>
            <div className="auth-header">
              <h1>📚 CourseHub</h1>
              <p>{t('auth.login')}</p>
            </div>

            <Tabs activeKey={activeRole} onChange={setActiveRole}>
              <Tabs.TabPane tab={t('auth.student')} key="student">
                <Form
                  form={form}
                  onFinish={onFinish}
                  layout="vertical"
                  autoComplete="off"
                >
                  <Form.Item
                    name="email"
                    label={t('auth.email')}
                    rules={[
                      { required: true, message: t('auth.email') },
                      { type: 'email', message: 'Invalid email' },
                    ]}
                  >
                    <Input
                      prefix={<UserOutlined />}
                      placeholder="example@email.com"
                      size="large"
                      className="auth-input"
                    />
                  </Form.Item>

                  <Form.Item
                    name="password"
                    label={t('auth.password')}
                    rules={[
                      { required: true, message: t('auth.password') },
                    ]}
                  >
                    <Input.Password
                      prefix={<LockOutlined />}
                      size="large"
                      className="auth-input"
                    />
                  </Form.Item>

                  <Form.Item>
                    <Button
                      type="primary"
                      htmlType="submit"
                      block
                      size="large"
                      loading={isLoading}
                    >
                      {t('auth.login')}
                    </Button>
                  </Form.Item>

                  <div className="auth-footer">
                    <p>
                      {t('auth.noAccount')}
                      <a href="/register"> {t('auth.register')}</a>
                    </p>
                  </div>
                </Form>
              </Tabs.TabPane>

              <Tabs.TabPane tab={t('auth.teacher')} key="teacher">
                <Form
                  onFinish={onFinish}
                  layout="vertical"
                  autoComplete="off"
                >
                  <Form.Item
                    name="email"
                    label={t('auth.email')}
                    rules={[
                      { required: true, message: t('auth.email') },
                      { type: 'email', message: 'Invalid email' },
                    ]}
                  >
                    <Input
                      prefix={<UserOutlined />}
                      placeholder="example@email.com"
                      size="large"
                      className="auth-input"
                    />
                  </Form.Item>

                  <Form.Item
                    name="password"
                    label={t('auth.password')}
                    rules={[
                      { required: true, message: t('auth.password') },
                    ]}
                  >
                    <Input.Password
                      prefix={<LockOutlined />}
                      size="large"
                      className="auth-input"
                    />
                  </Form.Item>

                  <Form.Item>
                    <Button
                      type="primary"
                      htmlType="submit"
                      block
                      size="large"
                      loading={isLoading}
                    >
                      {t('auth.login')}
                    </Button>
                  </Form.Item>

                  <div className="auth-footer">
                    <p>
                      {t('auth.noAccount')}
                      <a href="/register"> {t('auth.register')}</a>
                    </p>
                  </div>
                </Form>
              </Tabs.TabPane>
            </Tabs>
          </Card>
        </div>

        <div className="auth-illustration">
          <div className="illustration-content">
            <h2>Welcome Back!</h2>
            <p>Continue your learning journey</p>
            <div className="animation-boxes">
              <div className="box box1"></div>
              <div className="box box2"></div>
              <div className="box box3"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
