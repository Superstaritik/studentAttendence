import React, { useEffect, useMemo, useState } from 'react';
import api from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function SummaryPage() {
  const [summary, setSummary] = useState({ perStudent: [], classSummary: [] });
  const [className, setClassName] = useState('');

  useEffect(() => {
    const fetch = async () => {
      const { data } = await api.get('/api/attendance/summary', { params: { className: className || undefined } });
      setSummary(data);
    };
    fetch();
  }, [className]);

  const classes = useMemo(() => summary.classSummary.map(c=>c.className), [summary]);

  return (
    <div className="container">
      <div className="card" style={{marginBottom:16, display:'flex', gap:12, alignItems:'center'}}>
        <div className="hint">Filter class</div>
        <select className="select" value={className} onChange={e=>setClassName(e.target.value)}>
          <option value="">All</option>
          {classes.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="grid">
        <div className="card">
          <h3 style={{marginTop:0}}>Class-wise Attendance %</h3>
          <div style={{width:'100%', height:300}}>
            <ResponsiveContainer>
              <BarChart data={summary.classSummary}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="className" />
                <YAxis domain={[0,100]} />
                <Tooltip />
                <Bar dataKey="presentPercent" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 style={{marginTop:0}}>Per-student Attendance %</h3>
          <div style={{width:'100%', height:400}}>
            <ResponsiveContainer>
              <BarChart data={summary.perStudent}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="rollNumber" />
                <YAxis domain={[0,100]} />
                <Tooltip />
                <Bar dataKey="presentPercent" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="hint">X-axis: Roll No., hover bars to see names</div>
        </div>
      </div>
    </div>
  );
}
