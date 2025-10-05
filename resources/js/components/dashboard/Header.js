import React from 'react';

const Header = () => (
  <header className="dashboard-header">
    <h1>DASHBOARD</h1>
    <div className="dashboard-user">
      <img src="https://randomuser.me/api/portraits/men/75.jpg" alt="User" className="user-avatar" />
      <div>
        <div className="user-name">Kim Taehyung</div>
        <div className="user-role">Admin</div>
      </div>
    </div>
  </header>
);

export default Header;
