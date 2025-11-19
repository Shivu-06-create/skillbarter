import React, { useState } from 'react';

export default function SkillCard({ skill }) {
  const [revealed, setRevealed] = useState(false);
  const reveal = () => setRevealed(true);

  return (
    <div className="card fade-in">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div>
          <h3 style={{margin:'0 0 6px'}}>{skill.title} <small style={{fontSize:12, color:'#6b7280'}}>({skill.type})</small></h3>
          <div className="small muted">By: {skill.user?.name || 'Unknown'}</div>
        </div>
        <div style={{textAlign:'right'}}>
          <div className="small muted">{skill.durationHours ? `${skill.durationHours} hr` : ''}</div>
          <div className="small muted">{new Date(skill.createdAt).toLocaleDateString()}</div>
        </div>
      </div>

      <p style={{marginTop:10, marginBottom:10}} className="muted">{skill.description}</p>

      <div style={{marginBottom:10}}>
        {skill.tags?.map((t, i)=> <span key={i} className="tag">{t}</span>)}
      </div>

      {!revealed ? (
        <button onClick={reveal} className="btn btn-primary">Contact</button>
      ) : (
        <div className="contact-area">
          <div><strong>Email:</strong> {skill.user?.contactVisible || skill.user?.email ? skill.user?.email : 'Hidden'}</div>
          <div><strong>Discord:</strong> {skill.user?.discord || 'N/A'}</div>
        </div>
      )}
    </div>
  );
}
