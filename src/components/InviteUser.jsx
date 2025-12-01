import React, { useState } from 'react';
import { db } from '../firebase.js';
import { doc, updateDoc, arrayUnion, collection, query, where, getDocs } from 'firebase/firestore';

const InviteUser = ({ roomId }) => {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');

  const invite = async (e) => {
    e.preventDefault(); e.stopPropagation();
    if (!email.trim()) return;
    const q = query(collection(db, 'users'), where('email', '==', email));
    const snap = await getDocs(q);
    if (snap.empty) { setMsg('User not found'); return; }
    await updateDoc(doc(db, 'rooms', roomId), { members: arrayUnion(email) });
    setEmail(''); setMsg('Invited!');
    setTimeout(() => setMsg(''), 2000);
  };

  return (
    <form onSubmit={invite} style={{ display: 'inline' }}>
      <input placeholder="email" value={email} onChange={e => setEmail(e.target.value)} style={{ width: '90px', fontSize: '12px', padding: '2px' }} />
      <button type="submit" style={{ fontSize: '12px', padding: '2px 4px', marginLeft: '2px' }}>Invite</button>
      {msg && <span style={{ marginLeft: '5px', fontSize: '11px', color: msg.includes('not') ? 'red' : 'green' }}>{msg}</span>}
    </form>
  );
};

export default InviteUser;