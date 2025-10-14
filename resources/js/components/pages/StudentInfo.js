import React, { useState, useEffect } from 'react';
import '../../../sass/faculty/facultyinfo.scss';
import '../../../sass/pages/student.scss';
import axios from 'axios';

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
  const [students, setStudents] = useState(studentList);
  const [showAdd, setShowAdd] = useState(false);

  const filteredStudents = students.filter(student => {
    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase());
    const matchesDept = department === 'All' || student.tags.includes(department);
    const matchesCourse = course === 'All' || student.tags.includes(course);
    return matchesSearch && matchesDept && matchesCourse;
  });

  function handleAdd(newStudent) {
    setStudents(prev => [newStudent, ...prev]);
  }

  // Load students from the API on mount. Falls back to the sample list on error.
  useEffect(() => {
    axios.get('/api/students')
      .then(res => {
        if (Array.isArray(res.data)) {
          const mapped = res.data.map(s => ({
            name: `${s.first_name || ''} ${s.last_name || ''}`.trim(),
            id: s.student_id,
            dbId: s.id,
            tags: [s.course || 'Unspecified', s.department || 'Unspecified'],
            email: s.email,
            phone: s.contact || '',
            yearLevel: s.year_level || 'N/A',
            avatar: s.avatar || 'https://randomuser.me/api/portraits/lego/1.jpg',
          }));
          setStudents(mapped);
        }
      })
      .catch(err => {
        // keep the local sample list and allow offline dev
        console.warn('Failed to load students from API, using sample list', err && err.message);
      });
  }, []);

  // --- Inline AddStudentModal component ---
  const initialForm = {
    firstName: '',
    lastName: '',
    middleName: '',
    sex: '',
    age: '',
    dob: '',
    email: '',
    contact: '',
    address: '',
    city: '',
    zip: '',
    studentId: '',
    course: '',
    department: '',
    yearLevel: '',
    dateEnrolled: '',
    status: 'Active',
  };

  const [asmForm, setAsmForm] = useState(initialForm);

  const resetAsmForm = () => setAsmForm(initialForm);

  const asmHandleChange = (field, value) => setAsmForm(prev => ({ ...prev, [field]: value }));

  const asmBuildStudent = (data) => ({
    name: `${data.firstName} ${data.lastName}`.trim(),
    id: data.studentId,
    tags: [data.course || 'Unspecified', data.department || 'Unspecified'],
    email: data.email,
    phone: data.contact,
    yearLevel: data.yearLevel || 'N/A',
    avatar: 'https://randomuser.me/api/portraits/lego/1.jpg',
  });

  const asmSubmit = (e) => {
    e.preventDefault();
    if (!asmForm.firstName || !asmForm.lastName || !asmForm.studentId) {
      alert('Please fill First Name, Last Name and Student ID');
      return;
    }
    // Build payload matching the API/controller expectations
    const payload = {
      first_name: asmForm.firstName,
      last_name: asmForm.lastName,
      middle_name: asmForm.middleName,
      sex: asmForm.sex,
      age: asmForm.age,
      dob: asmForm.dob,
      email: asmForm.email,
      contact: asmForm.contact,
      address: asmForm.address,
      city: asmForm.city,
      zip: asmForm.zip,
      student_id: asmForm.studentId,
      course: asmForm.course,
      department: asmForm.department,
      year_level: asmForm.yearLevel,
      date_enrolled: asmForm.dateEnrolled,
      status: asmForm.status,
    };

    // POST to API and use server response (which includes persisted fields)
    axios.post('/api/students', payload)
      .then(res => {
        const s = res.data;
        const uiStudent = {
          name: `${s.first_name || ''} ${s.last_name || ''}`.trim(),
          id: s.student_id,
          dbId: s.id,
          tags: [s.course || 'Unspecified', s.department || 'Unspecified'],
          email: s.email,
          phone: s.contact || '',
          yearLevel: s.year_level || 'N/A',
          avatar: s.avatar || 'https://randomuser.me/api/portraits/lego/1.jpg',
        };
        handleAdd(uiStudent);
        // notify other pages (Report) to refresh
        try { window.dispatchEvent(new Event('dataUpdated')); } catch (e) { /* noop */ }
        resetAsmForm();
        setShowAdd(false);
      })
      .catch(err => {
        // If API fails, still add locally so UX isn't blocked; surface error details if available.
        console.warn('Failed to save student to API', err && err.response ? err.response.data : err && err.message);
  const fallback = asmBuildStudent(asmForm);
  // mark as not-yet-persisted
  fallback.dbId = null;
  handleAdd(fallback);
  try { window.dispatchEvent(new Event('dataUpdated')); } catch (e) { /* noop */ }
        resetAsmForm();
        setShowAdd(false);
        if (err && err.response && err.response.data && err.response.data.message) {
          alert('Warning: ' + err.response.data.message + '. Student was added locally but not persisted.');
        } else {
          alert('Student added locally but failed to save to server.');
        }
      });
  };

  // Delete handler: if the student has a server id (dbId), request server deletion
  const handleDelete = (student, idx) => {
    if (student.dbId) {
      axios.delete(`/api/students/${student.dbId}`)
        .then(() => {
          setStudents(prev => prev.filter((_, i) => i !== idx));
          try { window.dispatchEvent(new Event('dataUpdated')); } catch (e) { /* noop */ }
        })
        .catch(err => {
          console.warn('Failed to delete student on server, removing locally', err && err.message);
          // Still remove locally to keep UX responsive; inform the user.
          setStudents(prev => prev.filter((_, i) => i !== idx));
          alert('Student removed locally but server delete may have failed.');
        });
    } else {
      // not persisted yet — remove locally
      setStudents(prev => prev.filter((_, i) => i !== idx));
      try { window.dispatchEvent(new Event('dataUpdated')); } catch (e) { /* noop */ }
    }
  };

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
          <button className="facultyinfo-add-btn" onClick={() => setShowAdd(true)}>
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
          <div key={student.dbId || student.id || idx} className="facultyinfo-card">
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
              <button className="facultyinfo-delete-btn" onClick={() => handleDelete(student, idx)}>&#128465;</button>
            </div>
          </div>
        ))}
      </div>
      {/* Inline modal markup */}
      {showAdd && (
        <div className="asm-modal-overlay" role="dialog" aria-modal="true">
          <div className="asm-modal">
            <h2>Add Student</h2>
            <form className="asm-form" onSubmit={asmSubmit}>
              <div className="asm-row">
                <input placeholder="First Name" value={asmForm.firstName} onChange={e => asmHandleChange('firstName', e.target.value)} />
                <input placeholder="Last Name" value={asmForm.lastName} onChange={e => asmHandleChange('lastName', e.target.value)} />
                <input placeholder="Middle Name" value={asmForm.middleName} onChange={e => asmHandleChange('middleName', e.target.value)} />
              </div>

              <div className="asm-row">
                <select value={asmForm.sex} onChange={e => asmHandleChange('sex', e.target.value)}>
                  <option value="">Sex</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
                <input placeholder="Age" value={asmForm.age} onChange={e => asmHandleChange('age', e.target.value)} />
                <input type="date" value={asmForm.dob} onChange={e => asmHandleChange('dob', e.target.value)} />
              </div>

              <div className="asm-row">
                <input placeholder="Email address" value={asmForm.email} onChange={e => asmHandleChange('email', e.target.value)} />
                <input placeholder="Contact Number" value={asmForm.contact} onChange={e => asmHandleChange('contact', e.target.value)} />
              </div>

              <div className="asm-row">
                <input placeholder="Address" value={asmForm.address} onChange={e => asmHandleChange('address', e.target.value)} />
              </div>

              <div className="asm-row">
                <input placeholder="City" value={asmForm.city} onChange={e => asmHandleChange('city', e.target.value)} />
                <input placeholder="Zip Code" value={asmForm.zip} onChange={e => asmHandleChange('zip', e.target.value)} />
              </div>

              <h3>Academic Info</h3>
              <div className="asm-row">
                <input placeholder="Student ID" value={asmForm.studentId} onChange={e => asmHandleChange('studentId', e.target.value)} />
                <select value={asmForm.course} onChange={e => asmHandleChange('course', e.target.value)}>
                  <option value="">Course</option>
                  <option>BSIT</option>
                  <option>BSCS</option>
                  <option>BS Biology</option>
                </select>
                <select value={asmForm.department} onChange={e => asmHandleChange('department', e.target.value)}>
                  <option value="">Department</option>
                  <option>AP</option>
                  <option>ASP</option>
                  <option>CSP</option>
                </select>
              </div>

              <div className="asm-row">
                <select value={asmForm.yearLevel} onChange={e => asmHandleChange('yearLevel', e.target.value)}>
                  <option value="">Year Level</option>
                  <option>1st Year</option>
                  <option>2nd Year</option>
                  <option>3rd Year</option>
                  <option>4th Year</option>
                </select>
                <input type="date" value={asmForm.dateEnrolled} onChange={e => asmHandleChange('dateEnrolled', e.target.value)} />
                <select value={asmForm.status} onChange={e => asmHandleChange('status', e.target.value)}>
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>

              <div className="asm-actions">
                <button type="button" className="asm-cancel" onClick={() => { resetAsmForm(); setShowAdd(false); }}>Cancel</button>
                <button type="submit" className="asm-save">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentInfo;
