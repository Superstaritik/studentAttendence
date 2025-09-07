import React, { useEffect, useMemo, useState } from 'react';
import api from '../services/api';
import StudentCard from '../components/StudentCard';
import Button from '../components/Button';

const todayStr = () => {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth()+1).padStart(2,'0');
  const dd = String(d.getDate()).padStart(2,'0');
  return `${yyyy}-${mm}-${dd}`;
};

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [className, setClassName] = useState('');
  const [date, setDate] = useState(todayStr());
  const [statusMap, setStatusMap] = useState({}); // studentId -> Present/Absent
  const [loading, setLoading] = useState(false);

  const classes = useMemo(() => {
    const s = new Set(students.map(s=>s.className));
    return Array.from(s);
  }, [students]);

  useEffect(() => {
    const fetch = async () => {
      const { data } = await api.get('/api/students', { params: { className: className || undefined } });
      setStudents(data);
      const initial = {};
      data.forEach(s => initial[s._id] = 'Present'); // default to Present for speed
      setStatusMap(initial);
    };
    fetch();
  }, [className]);

  const handleChange = (id, value) => setStatusMap(prev => ({ ...prev, [id]: value }));

  const submit = async () => {
    setLoading(true);
    try {
      const records = students.map(s => ({ studentId: s._id, status: statusMap[s._id] || 'Absent' }));
      const cls = className || (students[0]?.className || 'Class A');
      await api.post('/api/attendance', { date, className: cls, records });
      alert('Attendance saved ✅');
    } catch (e) {
      alert(e.response?.data?.error || 'Failed to save');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="grid" style={{gap:16}}>
        <div className="card">
          <div className="grid" style={{gap:12}}>
            <div className="kpi">
              <div>
                <div className="hint">Date</div>
                <input className="input" type="date" value={date} onChange={e=>setDate(e.target.value)} />
              </div>
              <div>
                <div className="hint">Class</div>
                <select className="select" value={className} onChange={e=>setClassName(e.target.value)}>
                  <option value="">All</option>
                  {classes.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 style={{marginTop:0}}>Students</h3>
          {students.map(s => (
            <StudentCard key={s._id} student={s} status={statusMap[s._id] || 'Absent'} onChange={handleChange} />
          ))}
          <div style={{display:'flex', justifyContent:'flex-end', marginTop:12}}>
            <Button disabled={loading} onClick={submit}>Submit Attendance</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
