import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Row, Col, Card, Button, Progress, Empty, Tabs, Modal, Form, Input, message, Badge } from 'antd';
import {
  BookOutlined,
  UserOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  CheckOutlined,
  StarOutlined,
} from '@ant-design/icons';
import useAuthStore from '../stores/authStore';
import useThemeStore from '../stores/themeStore';
import '../styles/Dashboard.css';

export default function DashboardPage() {
  const { t } = useTranslation();
  const { user } = useAuthStore();
  const { isDark } = useThemeStore();
  const [allCourses, setAllCourses] = useState([]);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    // Fetch all courses
    const mockCourses = [
      {
        id: 1,
        title: 'React Fundamentals',
        description: 'Learn React from scratch with modern hooks',
        progress: 65,
        lessons: 24,
        enrolled: 245,
        price: 29.99,
        rating: 4.8,
        instructor: 'John Doe',
      },
      {
        id: 2,
        title: 'Advanced JavaScript',
        description: 'Master JavaScript concepts and design patterns',
        progress: 40,
        lessons: 32,
        enrolled: 180,
        price: 39.99,
        rating: 4.9,
        instructor: 'Jane Smith',
      },
      {
        id: 3,
        title: 'Web Design Fundamentals',
        description: 'Create stunning and responsive websites',
        progress: 85,
        lessons: 18,
        enrolled: 320,
        price: 24.99,
        rating: 4.7,
        instructor: 'Mike Johnson',
      },
    ];
    setAllCourses(mockCourses);
    
    // Load enrolled courses from localStorage
    const saved = localStorage.getItem('enrolledCourses');
    if (saved) {
      setEnrolledCourses(JSON.parse(saved));
    }
  }, []);

  const handleEnroll = (courseId) => {
    const course = allCourses.find(c => c.id === courseId);
    if (course && !enrolledCourses.find(c => c.id === courseId)) {
      const newEnrolled = [...enrolledCourses, { ...course, enrolledDate: new Date() }];
      setEnrolledCourses(newEnrolled);
      localStorage.setItem('enrolledCourses', JSON.stringify(newEnrolled));
      message.success(`✅ Successfully enrolled in ${course.title}!`);
    }
  };

  const handleCreateCourse = (values) => {
    const newCourse = {
      id: allCourses.length + 1,
      ...values,
      progress: 0,
      lessons: 0,
      enrolled: 0,
      price: parseFloat(values.price),
      rating: 5,
      instructor: user?.name,
    };
    setAllCourses([...allCourses, newCourse]);
    setIsModalOpen(false);
    form.resetFields();
    message.success('Course created successfully!');
  };

  const isTeacher = user?.role === 'teacher';
  const coursesToDisplay = isTeacher ? allCourses : enrolledCourses;
  const totalEnrolled = enrolledCourses.length;

  return (
    <div className={`dashboard ${isDark ? 'dark' : 'light'}`}>
      <div className="dashboard-container">
        {/* Header Section */}
        <div className="dashboard-header">
          <div className="header-content">
            <h1>{t('dashboard.welcome')}, {user?.name}! 👋</h1>
            <p>
              {isTeacher
                ? t('dashboard.teacherDashboard')
                : t('dashboard.studentDashboard')}
            </p>
          </div>
          {isTeacher && (
            <Button
              type="primary"
              icon={<PlusOutlined />}
              size="large"
              onClick={() => setIsModalOpen(true)}
              className="create-course-btn"
            >
              Create Course
            </Button>
          )}
        </div>

        {/* Stats Section */}
        <Row gutter={[16, 16]} className="stats-grid">
          <Col xs={24} sm={12} lg={6}>
            <Card className="stat-card gradient-1">
              <div className="stat-content">
                <div className="stat-icon-wrapper">
                  <BookOutlined className="stat-icon" />
                </div>
                <div className="stat-info">
                  <p className="stat-label">{t('dashboard.myCourses')}</p>
                  <h3 className="stat-value">{allCourses.length}</h3>
                </div>
              </div>
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card className="stat-card gradient-2">
              <div className="stat-content">
                <div className="stat-icon-wrapper">
                  <UserOutlined className="stat-icon" />
                </div>
                <div className="stat-info">
                  <p className="stat-label">
                    {isTeacher ? 'Total Students' : 'Courses Enrolled'}
                  </p>
                  <h3 className="stat-value">
                    {isTeacher ? 245 : totalEnrolled}
                  </h3>
                </div>
              </div>
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card className="stat-card gradient-3">
              <div className="stat-content">
                <div className="stat-icon-wrapper">
                  <CheckOutlined className="stat-icon" />
                </div>
                <div className="stat-info">
                  <p className="stat-label">{t('dashboard.progress')}</p>
                  <h3 className="stat-value">
                    {isTeacher ? '12' : '68'}%
                  </h3>
                </div>
              </div>
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card className="stat-card gradient-4">
              <div className="stat-content">
                <div className="stat-icon-wrapper">
                  <StarOutlined className="stat-icon" />
                </div>
                <div className="stat-info">
                  <p className="stat-label">Completed</p>
                  <h3 className="stat-value">8</h3>
                </div>
              </div>
            </Card>
          </Col>
        </Row>

        {/* Courses Section */}
        <Row gutter={[16, 16]} style={{ marginTop: '40px' }}>
          <Col span={24}>
            <div className="courses-header">
              <h2>
                {isTeacher
                  ? t('dashboard.coursesCreated')
                  : t('dashboard.myCourses')}
              </h2>
              {!isTeacher && totalEnrolled > 0 && (
                <Badge
                  count={totalEnrolled}
                  style={{ backgroundColor: '#667eea' }}
                  className="enrolled-badge"
                />
              )}
            </div>
          </Col>
          {coursesToDisplay.length === 0 ? (
            <Col span={24}>
              <div className="empty-state">
                <Empty 
                  description={isTeacher ? "No courses created yet" : "You haven't enrolled in any courses yet"} 
                  style={{ marginTop: '40px' }}
                />
                {!isTeacher && (
                  <p className="empty-hint">Start by exploring courses to enroll!</p>
                )}
              </div>
            </Col>
          ) : (
            coursesToDisplay.map((course) => (
              <Col key={course.id} xs={24} md={12} lg={8}>
                <Card className="course-card" hoverable>
                  <div className="course-header">
                    <h3>{course.title}</h3>
                    {!isTeacher && enrolledCourses.find(c => c.id === course.id) && (
                      <Badge
                        count={<CheckOutlined style={{ color: '#52c41a' }} />}
                        style={{ backgroundColor: '#f6ffed' }}
                      />
                    )}
                  </div>
                  
                  <p className="course-desc">{course.description}</p>
                  
                  <div className="course-instructor">
                    by <strong>{course.instructor}</strong>
                  </div>

                  {!isTeacher && (
                    <>
                      <div className="course-progress">
                        <span>{t('dashboard.progress')}</span>
                        <span className="progress-value">{course.progress}%</span>
                      </div>
                      <Progress
                        percent={course.progress}
                        strokeColor={{
                          '0%': '#667eea',
                          '100%': '#764ba2',
                        }}
                        status={course.progress === 100 ? 'success' : 'active'}
                      />
                    </>
                  )}

                  <div className="course-stats">
                    <span>📚 {course.lessons} Lessons</span>
                    <span>⭐ {course.rating}</span>
                    <span>👥 {course.enrolled}</span>
                  </div>

                  <div className="course-actions">
                    {isTeacher ? (
                      <>
                        <Button
                          type="primary"
                          icon={<EditOutlined />}
                          block
                          className="action-btn"
                        >
                          Edit
                        </Button>
                        <Button
                          danger
                          icon={<DeleteOutlined />}
                          block
                          className="action-btn"
                          style={{ marginTop: '8px' }}
                        >
                          Delete
                        </Button>
                      </>
                    ) : (
                      <Button
                        type={enrolledCourses.find(c => c.id === course.id) ? 'default' : 'primary'}
                        disabled={!!enrolledCourses.find(c => c.id === course.id)}
                        block
                        className="action-btn"
                        onClick={() => handleEnroll(course.id)}
                        icon={enrolledCourses.find(c => c.id === course.id) ? <CheckOutlined /> : undefined}
                      >
                        {enrolledCourses.find(c => c.id === course.id) ? 'Enrolled ✓' : 'Enroll Now'}
                      </Button>
                    )}
                  </div>
                </Card>
              </Col>
            ))
          )}
        </Row>

        {/* Browse Available Courses Link for Students */}
        {!isTeacher && (
          <Row style={{ marginTop: '40px', textAlign: 'center' }}>
            <Col span={24}>
              <p style={{ color: isDark ? 'rgba(255,255,255,0.65)' : 'rgba(0,0,0,0.65)', fontSize: '16px' }}>
                Want to explore more courses?{' '}
                <a href="/courses" style={{ color: '#667eea', fontWeight: 'bold' }}>
                  Browse All Courses →
                </a>
              </p>
            </Col>
          </Row>
        )}
      </div>

      {/* Create Course Modal */}
      <Modal
        title="Create New Course"
        open={isModalOpen}
        onOk={() => form.submit()}
        onCancel={() => setIsModalOpen(false)}
        okText="Create"
        cancelText="Cancel"
      >
        <Form form={form} layout="vertical" onFinish={handleCreateCourse}>
          <Form.Item
            name="title"
            label="Course Title"
            rules={[{ required: true, message: 'Please enter course title' }]}
          >
            <Input placeholder="e.g., Advanced React" />
          </Form.Item>
          <Form.Item
            name="description"
            label="Description"
            rules={[{ required: true, message: 'Please enter description' }]}
          >
            <Input.TextArea rows={3} placeholder="Describe your course..." />
          </Form.Item>
          <Form.Item name="price" label="Price ($)">
            <Input type="number" step="0.01" placeholder="29.99" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
