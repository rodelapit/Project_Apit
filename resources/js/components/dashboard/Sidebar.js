import React from 'react';
import { useNavigate } from 'react-router-dom';

const Sidebar = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    navigate('/');
  };
  const { NavLink } = require('react-router-dom');
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">LOGO</div>
      <nav className="sidebar-nav">
        <ul>
          <li><NavLink to="/dashboard" className={({isActive}) => isActive ? 'active' : ''}>Dashboard</NavLink></li>
          <li><NavLink to="/faculty" className={({isActive}) => isActive ? 'active' : ''}>Faculty</NavLink></li>
          <li><NavLink to="/student" className={({isActive}) => isActive ? 'active' : ''}>Student</NavLink></li>
          <li><NavLink to="/report" className={({isActive}) => isActive ? 'active' : ''}>Report</NavLink></li>
          <li><NavLink to="/archive" className={({isActive}) => isActive ? 'active' : ''}>Archive</NavLink></li>
        </ul>
      </nav>
      <div className="sidebar-bottom">
        <ul>
          <li><NavLink to="/profile" className={({isActive}) => isActive ? 'active' : ''}>Profile</NavLink></li>
          <li><NavLink to="/settings" className={({isActive}) => isActive ? 'active' : ''}>Settings</NavLink></li>
        </ul>
        <button className="sidebar-logout" onClick={handleLogout}>Logout</button>
      </div>
    </aside>
  );
};

export default Sidebar;
