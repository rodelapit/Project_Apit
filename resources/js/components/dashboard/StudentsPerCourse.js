import React, { useEffect, useState } from 'react';
import DonutChart from './DonutChart';

const StudentsPerCourse = () => {
  const [departments, setDepartments] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    let mounted = true;
    fetch('/api/students/departments')
      .then((r) => r.json())
      .then((json) => {
        if (!mounted) return;
        const list = json.departments || [];
        setDepartments(list);
        setSelected(list[0] || null);
      })
      .catch((e) => {
        console.error('Failed to load departments', e);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const fetchUrl = selected ? `/api/students/counts-per-course?department=${encodeURIComponent(selected)}` : '/api/students/counts-per-course';

  const [open, setOpen] = React.useState(false);

  return (
    <div className="students-per-course">
      <div className="students-per-course-header">
        <h3>Students Per Course</h3>
        <div className="department-dropdown">
          <button className="dropdown-toggle" onClick={() => setOpen((s) => !s)}>
            {selected || 'All'}
            <span className="caret">▾</span>
          </button>
          {open && (
            <ul className="dropdown-menu" role="menu">
              <li role="menuitem" onClick={() => { setSelected(null); setOpen(false); }}>All</li>
              {departments.map((d) => (
                <li key={d} role="menuitem" onClick={() => { setSelected(d); setOpen(false); }}>{d}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <DonutChart title="Students Per Course" fetchUrl={fetchUrl} />
    </div>  
  );
};

export default StudentsPerCourse;
