import React, { useState, useEffect } from 'react';

import Sidebar from './Sidebar';
import Header from './Header';
import StatCard from './StatCard';
import DonutChart from './DonutChart';
import StudentsPerCourse from './StudentsPerCourse';
import { Outlet, useLocation } from 'react-router-dom';

const DashboardLayout = () => {
  const location = useLocation();
  const isDashboard = location.pathname === '/dashboard';
  const [totalStudents, setTotalStudents] = useState(null);
  const [totalFaculty, setTotalFaculty] = useState(null);
  const [totalCourses, setTotalCourses] = useState(null);
  const [totalDepartments, setTotalDepartments] = useState(null);

  useEffect(() => {
    let mounted = true;

    const fetchStats = async () => {
      try {
        const res = await fetch('/api/dashboard/stats');
        if (!res.ok) throw new Error('Network response not ok');
        const json = await res.json();
        if (!mounted) return;
        setTotalStudents(json.total_students);
        setTotalFaculty(json.total_faculty);
        setTotalCourses(json.total_courses);
        setTotalDepartments(json.total_departments);
      } catch (err) {
        console.error('Failed to load dashboard stats', err);
      }
    };

    // initial fetch
    fetchStats();
    // poll every 10s to reflect new additions
    const id = setInterval(fetchStats, 10000);

    return () => { mounted = false; if (id) clearInterval(id); };
  }, []);
  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="dashboard-main">
        <Header />
        <div className="dashboard-content">
          {isDashboard ? (
            <>
              <div className="dashboard-stats">
                <StatCard icon="students" label="Total Students" value={totalStudents !== null ? totalStudents : '...'} />
                <StatCard icon="faculty" label="Total Faculty" value={totalFaculty !== null ? totalFaculty : '...'} />
                <StatCard icon="courses" label="Total Courses" value={totalCourses !== null ? totalCourses : '...'} />
                <StatCard icon="departments" label="Total Departments" value={totalDepartments !== null ? totalDepartments : '...'} />
              </div>
              <div className="dashboard-charts">
                <StudentsPerCourse />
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
