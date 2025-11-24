import React from 'react';
import './HomePage.css';

const HomePage: React.FC = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            به <span className="highlight">اسمارت فیت هاب</span> خوش آمدید
          </h1>
          <p className="hero-description">
            پلتفرم هوشمند مدیریت باشگاه ورزشی - همراه شما برای رسیدن به بهترین فرم بدنی
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">شروع کنید</button>
            <button className="btn-secondary">درباره ما</button>
          </div>
        </div>
        <div className="hero-image">
          <div className="gradient-circle"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">چرا اسمارت فیت هاب؟</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🏋️</div>
              <h3>برنامه تمرینی شخصی</h3>
              <p>برنامه‌های تمرینی متناسب با اهداف و شرایط شما</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👨‍🏫</div>
              <h3>مربیان متخصص</h3>
              <p>بهترین مربیان با تخصص‌های مختلف</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>پیگیری پیشرفت</h3>
              <p>آنالیز کامل پیشرفت و عملکرد شما</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">۵۰۰+</div>
              <div className="stat-label">ورزشکار فعال</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">۵۰+</div>
              <div className="stat-label">مربی متخصص</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">۱۰۰۰+</div>
              <div className="stat-label">جلسه تمرینی</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">۹۸٪</div>
              <div className="stat-label">رضایت کاربران</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;