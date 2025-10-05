import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import DashboardLayout from './components/dashboard/index';
import Dashboard from './components/Dashboard';
import Faculty from './components/pages/Faculty';
import FacultyInfo from './components/pages/FacultyInfo';
import StudentInfo from './components/pages/StudentInfo';
import Report from './components/pages/Report';
import Archive from './components/pages/Archive';
import Profile from './components/pages/Profile';
import Settings from './components/pages/Settings';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/faculty" element={<FacultyInfo />} />
          <Route path="/faculty-info" element={<FacultyInfo />} />
          <Route path="/student" element={<StudentInfo />} />
          <Route path="/report" element={<Report />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}
