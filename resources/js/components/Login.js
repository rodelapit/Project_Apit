import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../sass/app.scss';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Example account
  const testAccount = {
    email: 'admin@test.com',
    password: 'password123'
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email === testAccount.email && password === testAccount.password) {
      // Login success
      navigate('/dashboard');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <h2>Login</h2>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div>
            <label>Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label>Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit">Login</button>
        </form>
        <p>Test account: admin@test.com / password123</p>
      </div>
    </div>
  );
}
