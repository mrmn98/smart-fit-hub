import React from 'react';
import Logo from './Logo';
import './Header.css';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-container">
        <Logo />
        <nav className="nav">
          <a href="#home">خانه</a>
          <a href="#classes">کلاس‌ها</a>
          <a href="#trainers">مربی‌ها</a>
          <a href="#pricing">تعرفه‌ها</a>
          <a href="#contact">تماس</a>
        </nav>
        <div className="header-actions">
          <button className="btn-login">ورود</button>
          <button className="btn-register">ثبت‌نام</button>
        </div>
      </div>
    </header>
  );
};

export default Header;