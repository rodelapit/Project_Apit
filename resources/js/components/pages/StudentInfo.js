import React, { useState } from 'react';
import '../../../sass/faculty/facultyinfo.scss';

const studentList = [
  {
    name: 'Somi Douma Jeon',
    id: '23100000002',
    tags: ['BSIT', 'CSP'],
    email: 'somi.jeon@urios.edu.ph',
    phone: '+63 912 3456 789',
    yearLevel: '1st Year',
    avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
  },
  {
    name: 'Jennie Ruby Kim',
    id: '23100000003',
    tags: ['BS Biology', 'ASP'],
    email: 'jennie.kim@urios.edu.ph',
    phone: '+63 912 3456 789',
    yearLevel: '3rd Year',
    avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
  },
  {
    name: 'Jennie Ruby Kim',
    id: '23100000003',
    tags: ['BS Geology', 'ASP'],
    email: 'jennie.kim@urios.edu.ph',
    phone: '+63 912 3456 789',
    yearLevel: '3rd Year',
    avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
  },
];

const departments = ['All', 'AP', 'ASP', 'BAP', 'CJEP', 'CSP'];
const courses = ['All', 'BSIT', 'BSCS', 'BS Biology', 'BS Geology'];

const StudentInfo = () => {
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('All');
  const [course, setCourse] = useState('All');

  const filteredStudents = studentList.filter(student => {
    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase());
    const matchesDept = department === 'All' || student.tags.includes(department);
    const matchesCourse = course === 'All' || student.tags.includes(course);
    return matchesSearch && matchesDept && matchesCourse;
  });

  return (
    <div className="facultyinfo-container">
      <div className="facultyinfo-header">
        <h1 className="facultyinfo-title">Student Info</h1>
        <div className="facultyinfo-controls">
          <select
            className="facultyinfo-select"
            value={department}
            onChange={e => setDepartment(e.target.value)}
          >
            {departments.map(dept => (
              <option key={dept} value={dept}>{dept === 'All' ? 'Department' : dept}</option>
            ))}
          </select>
          <select
            className="facultyinfo-select"
            value={course}
            onChange={e => setCourse(e.target.value)}
          >
            {courses.map(course => (
              <option key={course} value={course}>{course === 'All' ? 'Course' : course}</option>
            ))}
          </select>
          <button className="facultyinfo-add-btn">
            Add Student <span style={{ fontSize: '1.2rem' }}>+</span>
          </button>
        </div>
      </div>
      <div className="facultyinfo-search-row">
        <input
          className="facultyinfo-search"
          type="text"
          placeholder="Search faculty by name or email"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <span className="facultyinfo-search-icon">&#128269;</span>
      </div>
      <div className="facultyinfo-grid">
        {filteredStudents.map((student, idx) => (
          <div key={idx} className="facultyinfo-card">
            <div className="facultyinfo-card-header">
              <img src={student.avatar} alt={student.name} className="facultyinfo-avatar" />
              <div>
                <div className="facultyinfo-name">{student.name}</div>
                <div className="facultyinfo-id">ID: {student.id}</div>
              </div>
            </div>
            <div className="facultyinfo-tags">
              {student.tags.map((tag, i) => {
                let tagClass = 'facultyinfo-tag';
                if (tag === 'BSIT' || tag === 'BSCS' || tag === 'BS Biology' || tag === 'BS Geology') tagClass += ' bap';
                else if (tag === 'CSP') tagClass += ' csp';
                else if (tag === 'ASP') tagClass += ' asp';
                return <span key={i} className={tagClass}>{tag}</span>;
              })}
            </div>
            <div className="facultyinfo-email">&#9993; {student.email}</div>
            <div className="facultyinfo-phone">&#128222; {student.phone}</div>
            <div className="facultyinfo-exp-label">Year Level:</div>
            <div className="facultyinfo-exp-value">{student.yearLevel}</div>
            <div className="facultyinfo-actions">
              <button className="facultyinfo-edit-btn">&#9998; Edit</button>
              <button className="facultyinfo-delete-btn">&#128465;</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentInfo;
