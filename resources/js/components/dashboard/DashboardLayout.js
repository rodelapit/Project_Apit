import React from 'react';

import Sidebar from './Sidebar';
import Header from './Header';
import StatCard from './StatCard';
import DonutChart from './DonutChart';
import { Outlet, useLocation } from 'react-router-dom';

const DashboardLayout = () => {
  const location = useLocation();
  const isDashboard = location.pathname === '/dashboard';
  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="dashboard-main">
        <Header />
        <div className="dashboard-content">
          {isDashboard ? (
            <>
              <div className="dashboard-stats">
                <StatCard icon="students" label="Total Students" value={220} />
                <StatCard icon="faculty" label="Total Faculty" value={80} />
                <StatCard icon="courses" label="Total Courses" value={28} />
                <StatCard icon="departments" label="Total Departments" value={9} />
              </div>
              <div className="dashboard-charts">
                <DonutChart title="Students Per Course" labels={["BSIT","BSCS","BSEMC-DA","BSEMC-GD","BLIS"]} data={[80,60,40,30,10]} colors={["#F87171","#60A5FA","#34D399","#FBBF24","#F472B6"]} />
                <DonutChart title="Faculty Per Department" labels={["AP","ASP","BAP","CJEP","CSP","ETP","NP","TEP","THMP"]} data={[10,8,9,7,12,8,9,9,8]} colors={["#93C5FD","#6EE7B7","#FCD34D","#FCA5A5","#818CF8","#F9A8D4","#A7F3D0","#FDE68A","#BFDBFE"]} />
              </div>
            </>
          ) : (
            <Outlet />
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
