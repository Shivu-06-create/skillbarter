import React, { useEffect, useState } from 'react';
import API from '../api';
import SkillCard from '../components/SkillCard';

export default function Browse(){
  const [skills, setSkills] = useState([]);
  const [tag, setTag] = useState('');
  const [type, setType] = useState('');

  const fetchSkills = async () => {
    try {
      const res = await API.get('/search', { params: { tag: tag || undefined, type: type || undefined } });
      setSkills(res.data);
    } catch (err) {
      console.error(err);
      alert('Error fetching skills');
    }
  };

  useEffect(() => { fetchSkills(); }, []);

  return (
    <div>
      <h2>Browse Skills</h2>

      <div style={{display:'flex', gap:8, marginBottom:12}}>
        <input placeholder="tag (Coding, Music...)" value={tag} onChange={e=>setTag(e.target.value)} />
        <select value={type} onChange={e=>setType(e.target.value)}>
          <option value="">Any</option>
          <option value="offer">Offer</option>
          <option value="want">Want</option>
        </select>
        <button onClick={fetchSkills}>Search</button>
      </div>

      <div>
        {skills.length === 0 && <div>No skills found yet.</div>}
        {skills.map(s => <SkillCard key={s._id} skill={s} />)}
      </div>
    </div>
  );
}
