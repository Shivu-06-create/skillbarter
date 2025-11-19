import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Browse from './pages/Browse';
import CreateSkill from './pages/CreateSkill';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';
import Nav from './components/Nav';

export default function App() {
  return (
    <div>
      <Nav />
      <div style={{ maxWidth: 900, margin: '24px auto', padding: '0 12px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/create" element={<CreateSkill />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </div>
  );
}
