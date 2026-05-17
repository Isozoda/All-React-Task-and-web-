import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button, Card, Select, message, Tabs } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import useAuthStore from '../stores/authStore';
import useThemeStore from '../stores/themeStore';
import '../styles/Auth.css';

export default function RegisterPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { register, isLoading } = useAuthStore();
  const { isDark } = useThemeStore();
  const [form] = Form.useForm();
  const [role, setRole] = useState('student');

  const onFinish = async (values) => {
    try {
      await register(values.name, values.email, values.password, role);
      message.success(t('common.success'));
      navigate('/dashboard');
    } catch (error) {
      message.error(error.message);
    }
  };

  return (
    <div className={`auth-container ${isDark ? 'dark' : 'light'}`}>
      <div className="auth-wrapper">
        <div className="auth-content">
          <Card className="auth-card" bordered={false}>
            <div className="auth-header">
              <h1>📚 CourseHub</h1>
              <p>{t('auth.register')}</p>
            </div>

            <Form
              form={form}
              onFinish={onFinish}
              layout="vertical"
              autoComplete="off"
            >
              <Form.Item
                name="name"
                label={t('auth.fullname')}
                rules={[{ required: true, message: t('auth.fullname') }]}
              >
                <Input
                  prefix={<UserOutlined />}
                  placeholder="John Doe"
                  size="large"
                  className="auth-input"
                />
              </Form.Item>

              <Form.Item
                name="email"
                label={t('auth.email')}
                rules={[
                  { required: true, message: t('auth.email') },
                  { type: 'email', message: 'Invalid email' },
                ]}
              >
                <Input
                  prefix={<MailOutlined />}
                  placeholder="example@email.com"
                  size="large"
                  className="auth-input"
                />
              </Form.Item>

              <Form.Item label={t('auth.role')}>
                <Select
                  value={role}
                  onChange={setRole}
                  options={[
                    { value: 'student', label: t('auth.student') },
                    { value: 'teacher', label: t('auth.teacher') },
                  ]}
                  size="large"
                />
              </Form.Item>

              <Form.Item
                name="password"
                label={t('auth.password')}
                rules={[
                  { required: true, message: t('auth.password') },
                  { min: 6, message: 'Password must be at least 6 characters' },
                ]}
              >
                <Input.Password
                  prefix={<LockOutlined />}
                  size="large"
                  className="auth-input"
                />
              </Form.Item>

              <Form.Item
                name="confirm"
                label="Confirm Password"
                dependencies={['password']}
                rules={[
                  { required: true, message: 'Confirm your password' },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue('password') === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(new Error('Passwords do not match'));
                    },
                  }),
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
                  {t('auth.register')}
                </Button>
              </Form.Item>

              <div className="auth-footer">
                <p>
                  {t('auth.haveAccount')}
                  <a href="/login"> {t('auth.login')}</a>
                </p>
              </div>
            </Form>
          </Card>
        </div>

        <div className="auth-illustration">
          <div className="illustration-content">
            <h2>Join Us Today!</h2>
            <p>Start learning from the best instructors</p>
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
