import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const [form, setForm] = useState({ name:'', email:'', password:'' });
  const navigate = useNavigate();

  const change = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/register', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || 'Registration failed');
    }
  };

  return (
    <div style={{maxWidth:420}}>
      <h2>Register</h2>
      <form onSubmit={submit} style={{display:'grid', gap:8}}>
        <input placeholder="Name" value={form.name} onChange={change('name')} required />
        <input placeholder="Email" value={form.email} onChange={change('email')} required />
        <input placeholder="Password" type="password" value={form.password} onChange={change('password')} required />
        <button type="submit" style={{padding:8, background:'#0ea5e9', color:'#fff', border:'none', borderRadius:6}}>Register</button>
      </form>
    </div>
  );
}
