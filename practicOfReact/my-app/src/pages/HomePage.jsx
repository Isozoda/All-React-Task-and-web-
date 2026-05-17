import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Row, Col, Card } from 'antd';
import {
  RocketOutlined,
  BookOutlined,
  UserOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons';
import useThemeStore from '../stores/themeStore';
import '../styles/Home.css';

function useCount(target, duration = 1200) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const startTime = performance.now();

    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * (target - start) + start);
      setValue(current);
      if (progress < 1) requestAnimationFrame(tick);
    }

    const raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return value;
}

function StatCard({ icon, title, value, suffix }) {
  const animated = useCount(value, 1400);
  return (
    <Card className="stat-card" hoverable>
      <div className="stat-icon">{icon}</div>
      <div className="stat-value">{animated}{suffix || ''}</div>
      <div className="stat-title">{title}</div>
    </Card>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const { isDark } = useThemeStore();

  const features = [
    { icon: '🎓', title: 'Expert Instructors', desc: 'Learn from industry professionals with real-world experience' },
    { icon: '🌍', title: 'Learn Anywhere', desc: 'Accessible on any device — web, tablet, or mobile' },
    { icon: '📜', title: 'Certificates', desc: 'Earn recognized certificates to showcase your skills' },
    { icon: '💬', title: 'Community Support', desc: 'Join a friendly community to get help and feedback' },
    { icon: '📱', title: 'Mobile Ready', desc: 'Seamless experience across devices and screens' },
    { icon: '🎁', title: 'Lifetime Access', desc: 'One-time enrollment with lifetime access to materials' },
  ];

  return (
    <div className={`home-page ${isDark ? 'dark' : 'light'}`}>
      <section className="hero-section hero-gradient">
        <div className="hero-content container">
          <h1 className="hero-title">
            Learn, Grow, and <span className="highlight">Succeed</span>
          </h1>
          <p className="hero-subtitle">Access world-class courses and elevate your skills with expert instructors.</p>

          <div className="hero-buttons">
            <Button type="primary" size="large" onClick={() => navigate('/courses')} className="hero-btn primary">Explore Courses →</Button>
            <Button size="large" onClick={() => navigate('/register')} className="hero-btn ghost">Start for Free</Button>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="stats-container container">
          <Row gutter={[24, 24]}>
            <Col xs={12} sm={12} md={6}>
              <StatCard icon={<BookOutlined />} title="Total Courses" value={500} />
            </Col>
            <Col xs={12} sm={12} md={6}>
              <StatCard icon={<UserOutlined />} title="Active Students" value={50000} />
            </Col>
            <Col xs={12} sm={12} md={6}>
              <StatCard icon={<RocketOutlined />} title="Expert Instructors" value={250} />
            </Col>
            <Col xs={12} sm={12} md={6}>
              <StatCard icon={<CheckCircleOutlined />} title="Completion Rate" value={95} suffix="%" />
            </Col>
          </Row>
        </div>
      </section>

      <section className="features-section">
        <h2>Why Choose CourseHub?</h2>
        <div className="features-grid container">
          {features.map((f, i) => (
            <Card key={i} className="feature-card" hoverable>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="cta-section cta-gradient">
        <div className="cta-content container">
          <h2>Ready to Start Learning?</h2>
          <p>Join thousands of students already learning on CourseHub — level up your career today.</p>
          <Button type="primary" size="large" onClick={() => navigate('/register')} className="cta-btn glow">Sign Up Now</Button>
        </div>
      </section>
    </div>
  );
}
