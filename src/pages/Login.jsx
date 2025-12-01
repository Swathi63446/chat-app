import React, { useState } from 'react';
import { auth } from '../firebase.js';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/chat');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={wrapper}>
      {/* LEFT SIDE — LOGIN FORM */}
      <div style={center}>
        <form onSubmit={handleLogin} style={form}>
          <h2>Login</h2>
          {error && <p style={{ color: 'red' }}>{error}</p>}
          <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} style={input} />
          <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} style={input} />
          <button type="submit" style={btn}>Login</button>
          <p style={{ textAlign: 'center' }}>
            No account? <a href="/signup">Signup</a>
          </p>
        </form>
      </div>

      {/* RIGHT SIDE — n8n CHATBOT */}
      <div style={chatContainer}>
        <h3 style={{ marginBottom: '10px' }}>AI Assistant</h3>
        <iframe
          src="http://localhost:5678/webhook/28c4bf02-8a52-4b97-bdcc-32e1873365f7/chat"
          width="100%"
          height="500"
          style={{
            border: "1px solid #ccc",
            borderRadius: "10px"
          }}
          title="n8n-chatbot"
        />
      </div>
    </div>
  );
};

/* ==== Styles ==== */
const wrapper = {
  display: 'flex',
  justifyContent: 'space-around',
  alignItems: 'center',
  height: '100vh',
  background: '#f0f2f5',
  padding: '0 40px'
};

const center = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
};

const form = {
  background: 'white',
  padding: '40px',
  borderRadius: '10px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  width: '320px'
};

const input = {
  width: '100%',
  padding: '12px',
  margin: '8px 0',
  border: '1px solid #ddd',
  borderRadius: '6px'
};

const btn = {
  width: '100%',
  padding: '12px',
  background: '#42b883',
  color: 'white',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer'
};

const chatContainer = {
  width: '450px',
  height: '550px',
  background: 'white',
  padding: '20px',
  borderRadius: '10px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
};

export default Login;
