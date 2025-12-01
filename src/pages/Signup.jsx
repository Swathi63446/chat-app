import React, { useState } from 'react';
import { auth, db } from '../firebase.js';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      const user = cred.user;
      const displayName = name || email.split('@')[0];
      await updateProfile(user, { displayName });
      await setDoc(doc(db, 'users', user.uid), {
        email, name: displayName, online: false, profilePic: ''
      });
      navigate('/login');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={center}>
      <form onSubmit={handleSignup} style={form}>
        <h2>Signup</h2>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <input placeholder="Name (optional)" value={name} onChange={e => setName(e.target.value)} style={input} />
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} style={input} />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} style={input} />
        <button type="submit" style={btn}>Signup</button>
        <p style={{ textAlign: 'center' }}>
          Have account? <a href="/login">Login</a>
        </p>
      </form>
    </div>
  );
};

const center = { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f0f2f5' };
const form = { background: 'white', padding: '40px', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', width: '320px' };
const input = { width: '100%', padding: '12px', margin: '8px 0', border: '1px solid #ddd', borderRadius: '6px' };
const btn = { width: '100%', padding: '12px', background: '#42b883', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' };

export default Signup;