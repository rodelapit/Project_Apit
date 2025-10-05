import React from 'react';
import './app.css'; // Assuming global styles are here

const Login = () => {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', alignItems: 'center', justifyContent: 'center', background: '#fff' }}>
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        {/* Illustration (SVG) */}
        <img src="https://undraw.co/api/illustrations/undraw_studying_re_deca.svg" alt="Login Illustration" style={{ maxWidth: '80%', height: 'auto' }} />
      </div>
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ width: '350px', background: 'transparent', padding: '40px 30px', borderRadius: '8px', boxShadow: 'none' }}>
          <h2 style={{ fontWeight: 700, marginBottom: '30px', color: '#222' }}>Sign In</h2>
          <form>
            <input
              type="text"
              placeholder="Admin ID"
              style={{ width: '100%', padding: '12px', marginBottom: '16px', borderRadius: '6px', border: '1px solid #e0e0e0', fontSize: '16px' }}
            />
            <input
              type="password"
              placeholder="Password"
              style={{ width: '100%', padding: '12px', marginBottom: '16px', borderRadius: '6px', border: '1px solid #e0e0e0', fontSize: '16px' }}
            />
            <button
              type="submit"
              style={{ width: '100%', padding: '12px', background: '#3973b7', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 600, fontSize: '16px', cursor: 'pointer', marginBottom: '10px' }}
            >
              Sign In
            </button>
          </form>
          <div style={{ textAlign: 'right' }}>
            <a href="#" style={{ color: '#3973b7', textDecoration: 'none', fontSize: '15px', fontWeight: 500 }}>Forgot password?</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
