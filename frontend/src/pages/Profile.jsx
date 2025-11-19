import React, { useEffect, useState } from 'react';
import API from '../api';

export default function Profile(){
  const [skills, setSkills] = useState([]);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || 'null'));

  const fetchMine = async () => {
    try {
      const res = await API.get('/skills/mine');
      setSkills(res.data);
    } catch (err) {
      console.error(err);
      alert('Could not fetch your skills');
    }
  };

  useEffect(() => {
    fetchMine();
  }, []);

  return (
    <div>
      <h2>Profile</h2>
      {user ? <div><strong>{user.name}</strong> — {user.email}</div> : <div>Please login</div>}
      <h3 style={{marginTop:14}}>Your Skills</h3>
      <div>
        {skills.map(s => (
          <div key={s._id} style={{background:'#fff', padding:10, borderRadius:8, marginBottom:8}}>
            <div style={{display:'flex', justifyContent:'space-between'}}>
              <div><strong>{s.title}</strong> <small>({s.type})</small></div>
              <div>{s.tags?.join(', ')}</div>
            </div>
            <div style={{marginTop:8}}>{s.description}</div>
          </div>
        ))}
        {skills.length === 0 && <div>You have no skills yet.</div>}
      </div>
    </div>
  );
}
