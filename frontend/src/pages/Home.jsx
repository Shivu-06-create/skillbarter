import React from 'react';
import { Link } from 'react-router-dom';

export default function Home(){
  return (
    <div className="container fade-in">
      <div className="hero">
        <div className="hero-card">
          <span className="kicker">Community Time-Banking</span>
          <h1>Swap skills — grow together.</h1>
          <p className="lead">Teach what you know, learn something new, and connect with people who love doing the same. No money — just time and curiosity.</p>

          <div style={{display:'flex', gap:12, alignItems:'center', marginTop:18}}>
            <Link to="/browse"><button className="btn btn-primary">Browse Skills</button></Link>
            <Link to="/create"><button className="btn btn-ghost">Create Skill</button></Link>
          </div>

          <div style={{display:'flex',gap:18, marginTop:26}}>
            <div style={{flex:1}}>
              <div style={{fontWeight:700}}>Why SkillBarter?</div>
              <div className="muted" style={{marginTop:6}}>Earn experience by teaching, expand your network, and discover affordable learning — all powered by community.</div>
            </div>
            <div style={{width:140}}>
              <div style={{fontSize:12,color:'#6b7280'}}>Featured</div>
              <div style={{marginTop:8, background:'#fff', padding:10, borderRadius:10, boxShadow:'0 8px 20px rgba(12,18,26,0.06)'}}>
                <div style={{fontWeight:700}}>React Basics</div>
                <div className="small">by: Shiva • 1 hr</div>
              </div>
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="blob" />
          <div style={{position:'relative', zIndex:2}}>
            <h3 style={{marginTop:0}}>Spotlight</h3>
            <div className="small muted">Quick matches — find people who want what you offer.</div>

            <div style={{marginTop:16}}>
              <div style={{display:'grid',gap:10}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                  <div>
                    <div style={{fontWeight:700}}>Find a match</div>
                    <div className="small muted">Search by tag or skill</div>
                  </div>
                  <div style={{fontSize:24,fontWeight:700,color:'#7c3aed'}}>⚡</div>
                </div>

                <div className="card">
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                    <div>
                      <div style={{fontWeight:700}}>Guitar — 1 hr</div>
                      <div className="small muted">Want: Learn chords</div>
                    </div>
                    <div className="tag">Music</div>
                  </div>
                </div>

                <div className="card">
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                    <div>
                      <div style={{fontWeight:700}}>Python Help</div>
                      <div className="small muted">Offer: debugging support</div>
                    </div>
                    <div className="tag">Coding</div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>

      <div className="footer-space" />
    </div>
  );
}
