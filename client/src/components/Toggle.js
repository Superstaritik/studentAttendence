import React from 'react';

export default function Toggle({ value, onChange }) {
  return (
    <div className="toggle">
      <button type="button" className={value==='Present'?'active':''} onClick={() => onChange('Present')}>Present</button>
      <button type="button" className={value==='Absent'?'active':''} onClick={() => onChange('Absent')}>Absent</button>
    </div>
  );
}
