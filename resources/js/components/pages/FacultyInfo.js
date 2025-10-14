import React, { useState, useEffect } from 'react';
import '../../../sass/faculty/facultyinfo.scss';

const departments = ['All', 'BAP', 'CSP'];

const defaultForm = {
  firstName: '',
  middleName: '',
  lastName: '',
  sex: '',
  age: '',
  dob: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  zip: '',
  facultyId: '',
  department: '',
  designation: '',
  dateHired: '',
  experience: '',
  avatar: '',
  status: ''
};

const FacultyInfo = () => {
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('All');
  const [facultyList, setFacultyList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ ...defaultForm });
  const [filePreview, setFilePreview] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    let mounted = true;
    fetch('/api/faculty')
      .then(res => res.json())
      .then(data => {
        if (!mounted) return;
        // Ensure array
        setFacultyList(Array.isArray(data) ? data : []);
      })
      .catch(() => setFacultyList([]))
      .finally(() => setLoading(false));
    return () => { mounted = false; };
  }, []);

  const filteredFaculty = facultyList.filter(f => {
    const q = search.trim().toLowerCase();
    const matchesSearch = !q || (f.name && f.name.toLowerCase().includes(q)) || (f.email && f.email.toLowerCase().includes(q));
    const matchesDept = department === 'All' || (f.department && f.department === department);
    return matchesSearch && matchesDept;
  });

  const openModal = () => setShowModal(true);
  const closeModal = () => setShowModal(false);

  const openEdit = (faculty) => {
    const parts = (faculty.name || '').split(' ');
    const firstName = parts[0] || '';
    const lastName = parts.slice(1).join(' ') || '';
    setForm(prev => ({
      ...prev,
      firstName,
      middleName: '',
      lastName,
      email: faculty.email || '',
      phone: faculty.phone || '',
      department: faculty.department || '',
      designation: faculty.role || '',
      experience: faculty.experience || '',
      avatar: faculty.avatar || ''
    }));
    setFilePreview('');
    setEditingId(faculty.id);
    setShowModal(true);
  };

  const handleFormChange = (key, value) => setForm(prev => ({ ...prev, [key]: value }));

  const handleFile = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setFilePreview(reader.result);
      // keep avatar field empty when using file preview; backend expected URL in current implementation
      setForm(prev => ({ ...prev, avatar: '' }));
    };
    reader.readAsDataURL(file);
  };

  const submitForm = async (e) => {
    e.preventDefault();
    const payload = {
      name: `${form.firstName || ''} ${form.middleName || ''} ${form.lastName || ''}`.trim(),
      email: form.email,
      phone: form.phone,
      role: form.designation || '',
      department: form.department,
      experience: form.experience ? parseInt(form.experience, 10) : null,
      avatar: filePreview || form.avatar || ''
    };

    try {
      const url = editingId ? `/api/faculty/${editingId}` : '/api/faculty';
      const method = editingId ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      let body;
      try {
        body = await res.json();
      } catch (parseErr) {
        const text = await res.text().catch(() => 'Unknown server response');
        throw new Error(text || 'Server returned non-JSON response');
      }

      if (!res.ok) {
        // If validation error (422) include detailed errors in message
        if (res.status === 422 && body && body.errors) {
          const messages = Object.entries(body.errors).map(([k, v]) => `${k}: ${v.join(', ')}`).join('\n');
          throw new Error((body.message || 'Validation failed') + '\n' + messages);
        }
        const message = body?.message || 'Failed to create faculty';
        throw new Error(message);
      }

      if (editingId) {
        const updated = body;
        setFacultyList(prev => prev.map(f => f.id === updated.id ? updated : f));
        try { window.dispatchEvent(new Event('dataUpdated')); } catch (e) { /* noop */ }
      } else {
        const newFaculty = body;
        setFacultyList(prev => [newFaculty, ...prev]);
        try { window.dispatchEvent(new Event('dataUpdated')); } catch (e) { /* noop */ }
      }
      setForm({ ...defaultForm });
      setFilePreview('');
      setEditingId(null);
      closeModal();
    } catch (err) {
      alert('Unable to add faculty. ' + err.message);
    }
  };

  return (
    <div className="facultyinfo-container">
      <div className="facultyinfo-header">
        <h1 className="facultyinfo-title">Faculty Info</h1>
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
          <button className="facultyinfo-add-btn" onClick={openModal}>
            Add Faculty <span style={{ fontSize: '1.2rem' }}>+</span>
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
        {loading && <div>Loading...</div>}
        {!loading && filteredFaculty.map((faculty, idx) => (
          <div key={idx} className="facultyinfo-card card-compact">
            <div className="card-top">
              <div className="avatar-wrap">
                <img src={faculty.avatar || '/images/avatar-placeholder.png'} alt={faculty.name} className="facultyinfo-avatar large" />
              </div>
              <div className="card-header-text">
                <div className="facultyinfo-name">{faculty.name}</div>
                <div className="facultyinfo-id">ID: {faculty.id}</div>
              </div>
            </div>

            <div className="facultyinfo-tags-row">
              {(faculty.tags || []).slice(0,2).map((tag, i) => (
                <span key={i} className={`facultyinfo-tag ${tag.toLowerCase().replace(/\s+/g, '-')}`}>{tag}</span>
              ))}
            </div>

            <div className="contact-row">
              <div className="contact-item"><span className="icon">✉️</span> <span>{faculty.email}</span></div>
              <div className="contact-item"><span className="icon">📞</span> <span>{faculty.phone}</span></div>
            </div>

            {faculty.year_level && (
              <div className="year-level">
                <div className="year-label">Year Level:</div>
                <div className="year-value">{faculty.year_level}</div>
              </div>
            )}

            <div className="card-actions">
              <button className="facultyinfo-edit-btn small" onClick={() => openEdit(faculty)}>✏️ Edit</button>
              <button
                className="facultyinfo-delete-btn small"
                onClick={async () => {
                  // confirm then call API
                  if (!confirm(`Delete ${faculty.name || 'this faculty'} (ID: ${faculty.id})?`)) return;
                  try {
                    let res = await fetch(`/api/faculty/${faculty.id}`, { method: 'DELETE' });
                    if (!res.ok) {
                      // fallback: some servers/proxies disallow DELETE; try POST with _method override
                      if (res.status === 405) {
                        const formBody = new URLSearchParams();
                        formBody.append('_method', 'DELETE');
                        const res2 = await fetch(`/api/faculty/${faculty.id}`, {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                          body: formBody.toString()
                        });
                        if (!res2.ok) {
                          const body = await res2.json().catch(() => ({}));
                          throw new Error(body.message || `Server returned ${res2.status}`);
                        }
                        // success via method override
                        setFacultyList(prev => prev.filter(f => f.id !== faculty.id));
                        try { window.dispatchEvent(new Event('dataUpdated')); } catch (e) { /* noop */ }
                        return;
                      }
                      const body = await res.json().catch(() => ({}));
                      throw new Error(body.message || `Server returned ${res.status}`);
                    }
                    // remove from list
                    setFacultyList(prev => prev.filter(f => f.id !== faculty.id));
                    try { window.dispatchEvent(new Event('dataUpdated')); } catch (e) { /* noop */ }
                  } catch (err) {
                    alert('Unable to delete faculty. ' + err.message);
                  }
                }}
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="facultyinfo-modal-overlay">
          <div className="facultyinfo-modal">
            <h2>{editingId ? 'Edit Faculty' : 'Add Faculty'}</h2>
            <form onSubmit={submitForm}>
              <section className="faculty-section">
                <h3>Personal Information</h3>
                <div className="two-col">
                  <input required placeholder="First name" value={form.firstName} onChange={e => handleFormChange('firstName', e.target.value)} />
                  <input placeholder="Middle name" value={form.middleName} onChange={e => handleFormChange('middleName', e.target.value)} />
                </div>
                <div className="two-col">
                  <input required placeholder="Last name" value={form.lastName} onChange={e => handleFormChange('lastName', e.target.value)} />
                  <input placeholder="Sex" value={form.sex} onChange={e => handleFormChange('sex', e.target.value)} />
                </div>
                <div className="two-col">
                  <input placeholder="Date of birth" type="date" value={form.dob} onChange={e => handleFormChange('dob', e.target.value)} />
                  <input placeholder="Age" type="number" value={form.age} onChange={e => handleFormChange('age', e.target.value)} />
                </div>
              </section>

              <section className="faculty-section">
                <h3>Contact Information</h3>
                <div className="two-col">
                  <input required placeholder="Email" type="email" value={form.email} onChange={e => handleFormChange('email', e.target.value)} />
                  <input placeholder="Phone" value={form.phone} onChange={e => handleFormChange('phone', e.target.value)} />
                </div>
                <input placeholder="Address" value={form.address} onChange={e => handleFormChange('address', e.target.value)} />
                <div className="two-col">
                  <input placeholder="City" value={form.city} onChange={e => handleFormChange('city', e.target.value)} />
                  <input placeholder="ZIP" value={form.zip} onChange={e => handleFormChange('zip', e.target.value)} />
                </div>
              </section>

              <section className="faculty-section">
                <h3>Academic / Employment</h3>
                <div className="two-col">
                  <input placeholder="Faculty ID" value={form.facultyId} onChange={e => handleFormChange('facultyId', e.target.value)} />
                  <input placeholder="Department" value={form.department} onChange={e => handleFormChange('department', e.target.value)} />
                </div>
                <div className="two-col">
                  <input placeholder="Designation" value={form.designation} onChange={e => handleFormChange('designation', e.target.value)} />
                  <input placeholder="Date Hired" type="date" value={form.dateHired} onChange={e => handleFormChange('dateHired', e.target.value)} />
                </div>
                <div className="two-col">
                  <input placeholder="Experience (years)" type="number" value={form.experience} onChange={e => handleFormChange('experience', e.target.value)} />
                  <input placeholder="Status" value={form.status} onChange={e => handleFormChange('status', e.target.value)} />
                </div>
              </section>

              <section className="faculty-section">
                <h3>Profile Photo</h3>
                <div className="profile-row">
                  <div className="avatar-preview"><img src={filePreview || form.avatar || '/images/avatar-placeholder.png'} alt="preview" /></div>
                  <div style={{flex:1}}>
                    <input type="file" accept="image/*" onChange={handleFile} />
                    <input placeholder="Or Avatar URL" value={form.avatar} onChange={e => handleFormChange('avatar', e.target.value)} style={{marginTop:'0.6rem'}} />
                  </div>
                </div>
              </section>

              <div className="modal-actions">
                <button type="button" onClick={closeModal} className="facultyinfo-delete-btn">Cancel</button>
                <button type="submit" className="facultyinfo-edit-btn">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default FacultyInfo;
