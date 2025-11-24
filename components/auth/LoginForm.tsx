import React, { useState } from 'react';
import './AuthForms.css';

const LoginForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Login logic here
  };

  return (
    <div className="auth-form">
      <h2>ورود به حساب کاربری</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>ایمیل</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@email.com"
            required
          />
        </div>
        
        <div className="form-group">
          <label>رمز عبور</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
        </div>

        <div className="form-options">
          <label className="checkbox">
            <input type="checkbox" />
            مرا به خاطر بسپار
          </label>
          <a href="#forgot" className="forgot-link">فراموشی رمز عبور؟</a>
        </div>

        <button type="submit" className="btn-primary">ورود</button>
      </form>
    </div>
  );
};

export default LoginForm;