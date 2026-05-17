import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Row,
  Col,
  Card,
  Button,
  Input,
  Select,
  Empty,
  Badge,
  Rate,
  Space,
} from 'antd';
import { SearchOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import useThemeStore from '../stores/themeStore';
import '../styles/Courses.css';

const coursesData = [
  {
    id: 1,
    title: 'React Fundamentals',
    description: 'Learn React from scratch with practical examples',
    instructor: 'John Doe',
    price: 29.99,
    rating: 4.8,
    reviews: 245,
    students: 1230,
    level: 'Beginner',
    duration: '24 hours',
    image: '⚛️',
    badge: 'Popular',
  },
  {
    id: 2,
    title: 'Advanced JavaScript',
    description: 'Master JavaScript concepts and design patterns',
    instructor: 'Jane Smith',
    price: 39.99,
    rating: 4.9,
    reviews: 312,
    students: 1890,
    level: 'Advanced',
    duration: '32 hours',
    image: '✨',
    badge: 'Best Seller',
  },
  {
    id: 3,
    title: 'Web Design Fundamentals',
    description: 'Create stunning and responsive websites',
    instructor: 'Mike Johnson',
    price: 24.99,
    rating: 4.7,
    reviews: 189,
    students: 950,
    level: 'Beginner',
    duration: '18 hours',
    image: '🎨',
    badge: null,
  },
  {
    id: 4,
    title: 'Node.js & Express',
    description: 'Build scalable server-side applications',
    instructor: 'Sarah White',
    price: 34.99,
    rating: 4.8,
    reviews: 267,
    students: 1450,
    level: 'Intermediate',
    duration: '28 hours',
    image: '🚀',
    badge: 'New',
  },
  {
    id: 5,
    title: 'Python for Data Science',
    description: 'Analyze data and build machine learning models',
    instructor: 'Robert Brown',
    price: 44.99,
    rating: 4.9,
    reviews: 421,
    students: 2100,
    level: 'Advanced',
    duration: '40 hours',
    image: '🐍',
    badge: 'Popular',
  },
  {
    id: 6,
    title: 'Mobile App Development',
    description: 'Build iOS and Android apps with React Native',
    instructor: 'Emily Davis',
    price: 49.99,
    rating: 4.6,
    reviews: 156,
    students: 780,
    level: 'Intermediate',
    duration: '36 hours',
    image: '📱',
    badge: null,
  },
];

export default function CoursesPage() {
  const { t } = useTranslation();
  const { isDark } = useThemeStore();
  const [courses, setCourses] = useState(coursesData);
  const [searchTerm, setSearchTerm] = useState('');
  const [levelFilter, setLevelFilter] = useState('All');
  const [priceSort, setPriceSort] = useState('none');

  useEffect(() => {
    let filtered = coursesData.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesLevel =
        levelFilter === 'All' || course.level === levelFilter;
      return matchesSearch && matchesLevel;
    });

    if (priceSort === 'asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (priceSort === 'desc') {
      filtered.sort((a, b) => b.price - a.price);
    }

    setCourses(filtered);
  }, [searchTerm, levelFilter, priceSort]);

  return (
    <div className={`courses-page ${isDark ? 'dark' : 'light'}`}>
      <div className="courses-container">
        {/* Hero Section */}
        <div className="courses-hero">
          <h1>{t('courses.allCourses')}</h1>
          <p>Discover and learn from the best courses</p>
        </div>

        {/* Filters Section */}
        <div className="filters-section">
          <Row gutter={[16, 16]} align="middle">
            <Col xs={24} sm={12} md={8}>
              <Input
                placeholder={t('common.search')}
                prefix={<SearchOutlined />}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
                size="large"
              />
            </Col>
            <Col xs={24} sm={12} md={8}>
              <Select
                value={levelFilter}
                onChange={setLevelFilter}
                options={[
                  { value: 'All', label: 'All Levels' },
                  { value: 'Beginner', label: 'Beginner' },
                  { value: 'Intermediate', label: 'Intermediate' },
                  { value: 'Advanced', label: 'Advanced' },
                ]}
                className="filter-select"
                size="large"
                style={{ width: '100%' }}
              />
            </Col>
            <Col xs={24} sm={12} md={8}>
              <Select
                value={priceSort}
                onChange={setPriceSort}
                options={[
                  { value: 'none', label: 'Sort by Price' },
                  { value: 'asc', label: 'Price: Low to High' },
                  { value: 'desc', label: 'Price: High to Low' },
                ]}
                className="filter-select"
                size="large"
                style={{ width: '100%' }}
              />
            </Col>
          </Row>

          <div className="filter-stats">
            <span>Showing {courses.length} courses</span>
          </div>
        </div>

        {/* Courses Grid */}
        {courses.length === 0 ? (
          <Empty description="No courses found" />
        ) : (
          <Row gutter={[20, 20]}>
            {courses.map((course) => (
              <Col key={course.id} xs={24} sm={12} lg={8}>
                <Card
                  className="course-card"
                  hoverable
                  cover={
                    <div className="course-cover">
                      <div className="course-image-icon">
                        {course.image}
                      </div>
                      {course.badge && (
                        <Badge
                          count={course.badge}
                          className="course-badge"
                          style={{
                            backgroundColor: '#667eea',
                          }}
                        />
                      )}
                    </div>
                  }
                >
                  <div className="course-content">
                    <h3 className="course-title">{course.title}</h3>
                    <p className="course-instructor">
                      by {course.instructor}
                    </p>
                    <p className="course-description">
                      {course.description}
                    </p>

                    <div className="course-rating">
                      <Rate
                        value={Math.floor(course.rating)}
                        disabled
                        style={{ color: '#fadb14' }}
                      />
                      <span className="rating-text">
                        {course.rating} ({course.reviews} reviews)
                      </span>
                    </div>

                    <div className="course-meta">
                      <Space size="large" wrap>
                        <span className="meta-item">
                          👥 {course.students} students
                        </span>
                        <span className="meta-item">
                          ⏱️ {course.duration}
                        </span>
                      </Space>
                    </div>

                    <div className="course-level">
                      <span className="level-badge">{course.level}</span>
                    </div>

                    <div className="course-footer">
                      <div className="course-price">
                        <span className="price-label">Price</span>
                        <span className="price-value">
                          ${course.price.toFixed(2)}
                        </span>
                      </div>
                      <Button
                        type="primary"
                        icon={<ShoppingCartOutlined />}
                        block
                        size="large"
                        className="enroll-btn"
                      >
                        {t('courses.enroll')}
                      </Button>
                    </div>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </div>
    </div>
  );
}
