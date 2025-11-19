import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Nav(){
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav>
      <div className="nav-inner">
        <div className="brand">
          <div className="logo">SB</div>
          <div>
            <div style={{fontSize:14}}>SkillBarter</div>
            <div style={{fontSize:11,color:'rgba(255,255,255,0.6)',marginTop:2}}>Teach • Learn • Share</div>
          </div>
        </div>

        <Link to="/browse">Browse</Link>
        {token && <Link to="/create">Create</Link>}
        <div className="right">
          {token ? (
            <>
              <Link to="/profile">Profile</Link>
              <button onClick={logout} className="btn" style={{background:'#ef4444',padding:'8px 12px',borderRadius:8}}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register" className="btn" style={{background:'linear-gradient(90deg,#06b6d4,#7c3aed)'}}>Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
