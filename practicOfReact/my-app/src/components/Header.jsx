import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { Dropdown, Button, Space, Drawer } from 'antd';
import {
  MenuFoldOutlined,
  LogoutOutlined,
  UserOutlined,
  SunOutlined,
  MoonOutlined,
  GlobalOutlined,
} from '@ant-design/icons';
import useAuthStore from '../stores/authStore';
import useThemeStore from '../stores/themeStore';
import '../styles/Header.css';

export default function Header() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const { isDark, toggleTheme } = useThemeStore();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const languageMenu = {
    items: [
      {
        key: 'en',
        label: '🇬🇧 English',
        onClick: () => i18n.changeLanguage('en'),
      },
      {
        key: 'ta',
        label: '🇹🇯 Точики',
        onClick: () => i18n.changeLanguage('ta'),
      },
      {
        key: 'ru',
        label: '🇷🇺 Русский',
        onClick: () => i18n.changeLanguage('ru'),
      },
    ],
  };

  const userMenu = {
    items: [
      {
        key: '1',
        label: t('header.profile'),
        icon: <UserOutlined />,
        onClick: () => navigate('/profile'),
      },
      {
        key: '2',
        label: t('header.logout'),
        icon: <LogoutOutlined />,
        onClick: handleLogout,
      },
    ],
  };

  return (
    <header className={`header ${isDark ? 'dark' : 'light'}`}>
      <div className="header-container">
        <Link to="/" className="logo">
          📚 CourseHub
        </Link>

        <nav className="nav-desktop">
          <Link to="/" className="nav-link">
            {t('header.home')}
          </Link>
          <Link to="/courses" className="nav-link">
            {t('header.courses')}
          </Link>
          {user && (
            <Link to="/dashboard" className="nav-link">
              {t('header.dashboard')}
            </Link>
          )}
        </nav>

        <Space size="large" className="header-actions">
          <Dropdown menu={languageMenu} trigger={['click']}>
            <Button
              type="text"
              icon={<GlobalOutlined />}
              className="action-btn"
              title={t('common.search')}
            />
          </Dropdown>

          <Button
            type="text"
            icon={isDark ? <SunOutlined /> : <MoonOutlined />}
            onClick={toggleTheme}
            className="action-btn"
          />

          {user ? (
            <Dropdown menu={userMenu} trigger={['click']}>
              <Button type="primary" icon={<UserOutlined />}>
                {user.name}
              </Button>
            </Dropdown>
          ) : (
            <>
              <Link to="/login">
                <Button type="default">{t('header.login')}</Button>
              </Link>
              <Link to="/register">
                <Button type="primary">{t('header.register')}</Button>
              </Link>
            </>
          )}
        </Space>

        <Button
          type="text"
          icon={<MenuFoldOutlined />}
          className="menu-toggle"
          onClick={() => setDrawerOpen(true)}
        />
      </div>

      {/* Mobile Menu Drawer */}
      <Drawer
        title="Menu"
        placement="left"
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
      >
        <Space direction="vertical" style={{ width: '100%' }}>
          <Link to="/" onClick={() => setDrawerOpen(false)}>
            <Button block>{t('header.home')}</Button>
          </Link>
          <Link to="/courses" onClick={() => setDrawerOpen(false)}>
            <Button block>{t('header.courses')}</Button>
          </Link>
          {user && (
            <Link to="/dashboard" onClick={() => setDrawerOpen(false)}>
              <Button block>{t('header.dashboard')}</Button>
            </Link>
          )}
          {user && (
            <Button
              block
              danger
              onClick={() => {
                handleLogout();
                setDrawerOpen(false);
              }}
            >
              {t('header.logout')}
            </Button>
          )}
        </Space>
      </Drawer>
    </header>
  );
}
