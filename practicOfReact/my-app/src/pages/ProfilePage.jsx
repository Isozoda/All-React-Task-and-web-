import { useTranslation } from 'react-i18next';
import { Card, Form, Input, Button, Avatar, Space, Row, Col, message } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import useAuthStore from '../stores/authStore';
import useThemeStore from '../stores/themeStore';
import '../styles/Profile.css';

export default function ProfilePage() {
  const { t } = useTranslation();
  const { user } = useAuthStore();
  const { isDark } = useThemeStore();
  const [form] = Form.useForm();

  const handleUpdateProfile = (values) => {
    message.success(t('common.success'));
  };

  if (!user) {
    return <div>{t('common.loading')}</div>;
  }

  return (
    <div className={`profile-page ${isDark ? 'dark' : 'light'}`}>
      <div className="profile-container">
        <Row gutter={[30, 30]}>
          {/* Profile Header */}
          <Col xs={24} md={8}>
            <Card className="profile-card">
              <div className="profile-header">
                <Avatar
                  size={120}
                  icon={<UserOutlined />}
                  className="profile-avatar"
                />
                <h2>{user.name}</h2>
                <p className="profile-role">{user.role}</p>
              </div>

              <Space direction="vertical" style={{ width: '100%' }}>
                <div className="profile-info">
                  <span className="label">Email:</span>
                  <span className="value">{user.email}</span>
                </div>
                <div className="profile-info">
                  <span className="label">Role:</span>
                  <span className="value">{user.role === 'student' ? 'Student' : 'Instructor'}</span>
                </div>
              </Space>
            </Card>
          </Col>

          {/* Edit Profile Form */}
          <Col xs={24} md={16}>
            <Card className="profile-card">
              <h3>{t('common.edit')} Profile</h3>
              <Form
                form={form}
                layout="vertical"
                onFinish={handleUpdateProfile}
                initialValues={{
                  name: user.name,
                  email: user.email,
                }}
              >
                <Form.Item
                  name="name"
                  label="Full Name"
                  rules={[{ required: true }]}
                >
                  <Input size="large" />
                </Form.Item>

                <Form.Item
                  name="email"
                  label="Email"
                  rules={[
                    { required: true },
                    { type: 'email' }
                  ]}
                >
                  <Input size="large" disabled />
                </Form.Item>

                <Form.Item
                  name="bio"
                  label="Bio"
                >
                  <Input.TextArea rows={4} />
                </Form.Item>

                <Form.Item
                  name="newPassword"
                  label="New Password (Leave blank to keep current)"
                >
                  <Input.Password size="large" />
                </Form.Item>

                <Form.Item>
                  <Button type="primary" htmlType="submit" size="large" block>
                    {t('common.save')}
                  </Button>
                </Form.Item>
              </Form>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
}
