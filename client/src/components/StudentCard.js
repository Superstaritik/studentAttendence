import React from 'react';
import Toggle from './Toggle';

export default function StudentCard({ student, status, onChange }) {
  return (
    <div className="row">
      <div style={{display:'flex', gap:12, alignItems:'center'}}>
        <div className="card" style={{width:40, height:40, borderRadius:12, display:'grid', placeItems:'center'}}>
          {student.rollNumber}
        </div>
        <div>
          <div style={{fontWeight:700}}>{student.name}</div>
          <div style={{fontSize:12, color:'#aab5ff'}}>{student.className}</div>
        </div>
      </div>
      <Toggle value={status} onChange={(v) => onChange(student._id, v)} />
    </div>
  );
}
