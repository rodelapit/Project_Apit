import React, { useState, useEffect, useCallback } from 'react';
import '../../../sass/pages/report.scss';
import axios from 'axios';

const Report = () => {
  const [course, setCourse] = useState('');
  const [year, setYear] = useState('');
  const [students, setStudents] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [sRes, fRes] = await Promise.all([
        axios.get('/api/students').catch(() => ({ data: [] })),
        axios.get('/api/faculty').catch(() => ({ data: [] })),
      ]);

      const mappedStudents = Array.isArray(sRes.data) ? sRes.data.map(s => ({
        id: s.student_id,
        name: `${s.first_name || ''} ${s.last_name || ''}`.trim(),
        course: s.course || 'Unspecified',
        year: s.year_level || 'N/A',
        status: s.status || 'Enrolled',
      })) : [];

      const mappedFaculty = Array.isArray(fRes.data) ? fRes.data.map(f => ({
        id: f.id || f.facultyId || '',
        name: f.name || '',
        department: f.department || f.dept || 'Unspecified',
        status: f.status || 'Active'
      })) : [];

      setStudents(mappedStudents);
      setFaculty(mappedFaculty);
    } catch (err) {
      console.warn('Report fetch failed', err && err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const handler = () => fetchData();
    // listen to global updates (dispatched by add/delete in other pages)
    window.addEventListener('dataUpdated', handler);
    return () => window.removeEventListener('dataUpdated', handler);
  }, [fetchData]);

  const filtered = students.filter(r => {
    return (course ? r.course === course : true) && (year ? r.year === year : true);
  });

  // derive course list from fetched students (keep a couple defaults)
  const courses = Array.from(new Set(['BS Geology', 'BSIT', ...students.map(s => s.course)])).filter(Boolean);
  const years = Array.from(new Set(['1st Year', '2nd Year', '3rd Year', '4th Year', ...students.map(s => s.year)])).filter(Boolean);

  return (
    <div className="report-page">
      <div className="page-header">
        <h1>Report Info</h1>
        <div className="user-info">{/* keep space for avatar / actions if needed */}</div>
      </div>

      <div className="report-card">
        <div className="card-filters">
          <div className="filter">
            <label htmlFor="course-select">Select Course</label>
            <select id="course-select" value={course} onChange={e => setCourse(e.target.value)}>
              <option value="">All Courses</option>
              {courses.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="filter">
            <label htmlFor="year-select">Select Year Level</label>
            <select id="year-select" value={year} onChange={e => setYear(e.target.value)}>
              <option value="">All Years</option>
              {years.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
        </div>

        <div className="table-wrap">
          <table className="report-table">
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Course</th>
                <th>Year Level</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr><td colSpan={5}>Loading…</td></tr>
              )}
              {!loading && filtered.length === 0 && (
                <tr><td colSpan={5}>No students found.</td></tr>
              )}
              {!loading && filtered.map((row, idx) => (
                <tr key={(row.id || idx) + idx}>
                  <td className="mono">{row.id}</td>
                  <td>{row.name}</td>
                  <td>
                    <span className={`badge course ${row.course === 'BSIT' ? 'bsit' : ''}`}>{row.course}</span>
                  </td>
                  <td>{row.year}</td>
                  <td>
                    <span className="badge status enrolled">{row.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card-footer">
          <div className="pagination">
            <button className="pg">← Previous</button>
            <div className="pages">
              <button className="page active">1</button>
              <button className="page">2</button>
              <button className="page">3</button>
              <span className="dots">…</span>
              <button className="page">10</button>
            </div>
            <button className="pg">Next →</button>
          </div>
        </div>
      </div>

      {/* Faculty Report card (below, similar layout to screenshot) */}
      <div className="report-card" style={{ marginTop: '1.6rem' }}>
        <div className="card-filters">
          <div className="filter">
            <label>Department</label>
            <select onChange={() => { /* future: department filter */ }}>
              <option value="">All Departments</option>
              {Array.from(new Set(faculty.map(f => f.department))).map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        </div>

        <div className="table-wrap">
          <table className="report-table">
            <thead>
              <tr>
                <th>Faculty ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {faculty.length === 0 && <tr><td colSpan={4}>No faculty found.</td></tr>}
              {faculty.map((f, i) => (
                <tr key={f.id || i}>
                  <td className="mono">{f.id}</td>
                  <td>{f.name}</td>
                  <td>{f.department}</td>
                  <td><span className="badge status enrolled">{f.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Report;
