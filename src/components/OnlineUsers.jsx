import React, { useState, useEffect } from 'react';
import { db } from '../firebase.js';
import { collection, query, where, onSnapshot } from 'firebase/firestore';

const OnlineUsers = ({ currentUserEmail, usersMap }) => {
  const [online, setOnline] = useState([]);
  useEffect(() => {
    const q = query(collection(db, 'users'), where('online', '==', true));
    const unsub = onSnapshot(q, s => {
      setOnline(s.docs.map(d => d.data()).filter(u => u.email !== currentUserEmail));
    });
    return unsub;
  }, [currentUserEmail]);
  return (
    <div style={{ marginTop: '20px' }}>
      <h4 style={{ margin: '0 0 8px', fontSize: '14px' }}>Online</h4>
      {online.map(u => <div key={u.email} style={{ color: '#28a745', fontSize: '13px' }}>{u.name || u.email}</div>)}
    </div>
  );
};

export default OnlineUsers;