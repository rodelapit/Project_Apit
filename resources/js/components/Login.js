import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../sass/app.scss';

const ILLUSTRATION = 'https://undraw.co/api/illustrations/undraw_studying_re_deca.svg';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Example/test account (replace with real auth later)
  const testAccount = {
    email: 'admin@test.com',
    password: 'password123'
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email === testAccount.email && password === testAccount.password) {
      navigate('/dashboard');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="login-page">
      <div className="login-illustration">
        <img src={ILLUSTRATION} alt="Login illustration" />
      </div>

      <div className="login-panel">
        <div className="login-card">
          <h2 className="login-title">Sign In</h2>
          {error && <div className="error">{error}</div>}

          <form className="login-form" onSubmit={handleSubmit}>
            <label className="field">
              <span className="label-text">Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            <label className="field">
              <span className="label-text">Password</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>

            <button className="btn-primary" type="submit">Login</button>
          </form>

          <p className="hint">Test account: admin@test.com / password123</p>
        </div>
      </div>
    </div>
  );
}
