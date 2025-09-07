import React, { useEffect, useState } from 'react';
import Input from '../components/Input';
import Button from '../components/Button';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const [mode, setMode] = useState('login'); // 'login' or 'signup'
  const [form, setForm] = useState({ name:'', email:'', password:'' });
  const [loading, setLoading] = useState(false);
  const clientId = process.env.REACT_APP_GOOGLE_CLIENT_ID;

  useEffect(() => {
    if (!window.google || !clientId) return;
    /* global google */
    google.accounts.id.initialize({
      client_id: clientId,
      callback: async (resp) => {
        try {
          const { data } = await api.post('/api/auth/google', { idToken: resp.credential });
          login(data);
          window.location.href = '/students';
        } catch (e) {
          alert(e.response?.data?.error || 'Google auth failed');
        }
      }
    });
    const btn = document.getElementById('gsi-btn');
    if (btn) {
      google.accounts.id.renderButton(btn, { theme: 'outline', size: 'large', shape: 'pill' });
    }
  }, [clientId, login]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === 'signup') {
        const { data } = await api.post('/api/auth/signup', form);
        login(data);
      } else {
        const { data } = await api.post('/api/auth/login', { email: form.email, password: form.password });
        login(data);
      }
      window.location.href = '/students';
    } catch (e) {
      alert(e.response?.data?.error || 'Auth failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="grid" style={{maxWidth: 520, margin:'40px auto'}}>
        <div className="card">
          <h2 style={{margin:'4px 0 14px'}}>Welcome {mode==='signup'?'— Create account':'back'} 👋</h2>
          <form className="grid" style={{gap:12}} onSubmit={handleSubmit}>
            {mode==='signup' && (
              <Input label="Name" placeholder="Your name" value={form.name}
                onChange={(e)=>setForm({...form, name:e.target.value})} required />
            )}
            <Input label="Email" type="email" placeholder="you@school.com" value={form.email}
              onChange={(e)=>setForm({...form, email:e.target.value})} required />
            <Input label="Password" type="password" placeholder="••••••••" value={form.password}
              onChange={(e)=>setForm({...form, password:e.target.value})} required />
            <Button disabled={loading}>{mode==='signup'?'Sign up':'Log in'}</Button>
          </form>
          <div style={{textAlign:'center', marginTop:12, color:'#aab5ff'}}>or</div>
          <div id="gsi-btn" style={{display:'grid', placeItems:'center', marginTop:12}}></div>
          <div style={{textAlign:'center', marginTop:16}}>
            <button className="btn" type="button" onClick={()=>setMode(mode==='signup'?'login':'signup')}>
              {mode==='signup'?'Have an account? Log in':'New here? Create account'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
