import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function CreateSkill(){
  const [form, setForm] = useState({ type: 'offer', title: '', tags: '', description: '', durationHours: 1 });
  const navigate = useNavigate();

  const onChange = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form, tags: form.tags.split(',').map(t=>t.trim()).filter(Boolean) };
      await API.post('/skills', payload);
      alert('Skill created');
      navigate('/browse');
    } catch (err) {
      console.error(err);
      alert('Error creating skill — are you logged in?');
    }
  };

  return (
    <div>
      <h2>Create Skill</h2>
      <form onSubmit={submit} style={{display:'grid', gap:10, maxWidth:600}}>
        <label>Type
          <select value={form.type} onChange={onChange('type')}>
            <option value="offer">Offer</option>
            <option value="want">Want</option>
          </select>
        </label>

        <label>Title
          <input value={form.title} onChange={onChange('title')} required />
        </label>

        <label>Tags (comma separated)
          <input value={form.tags} onChange={onChange('tags')} placeholder="Coding, React, Music" />
        </label>

        <label>Description
          <textarea value={form.description} onChange={onChange('description')} rows={4} />
        </label>

        <label>Duration (hours)
          <input type="number" min="0.5" step="0.5" value={form.durationHours} onChange={onChange('durationHours')} />
        </label>

        <button type="submit" style={{padding:'8px 12px', background:'#10b981', color:'#fff', border:'none', borderRadius:6}}>Create</button>
      </form>
    </div>
  );
}
