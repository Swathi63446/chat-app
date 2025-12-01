import React, { useState, useEffect, useRef } from 'react';
import { db } from '../firebase.js';
import { collection, addDoc, onSnapshot, query, orderBy, updateDoc, doc, arrayUnion, arrayRemove, serverTimestamp } from 'firebase/firestore';
import Message from './Message.jsx';
import TypingIndicator from './TypingIndicator.jsx';

const ChatWindow = ({ roomId, user, userData, usersMap }) => {
  const [msgs, setMsgs] = useState([]);
  const [text, setText] = useState('');
  const [typing, setTyping] = useState([]);
  const endRef = useRef(null);
  const timeout = useRef(null);

  useEffect(() => {
    const q = query(collection(db, `rooms/${roomId}/messages`), orderBy('timestamp'));
    const unsub = onSnapshot(q, s => {
      const list = s.docs.map(d => ({ id: d.id, ...d.data() }));
      setMsgs(list);
      list.forEach(m => !m.readBy?.includes(user.email) && updateDoc(doc(db, `rooms/${roomId}/messages`, m.id), { readBy: arrayUnion(user.email) }));
    });
    const roomRef = doc(db, 'rooms', roomId);
    const unsubTyping = onSnapshot(roomRef, s => setTyping(s.data()?.typing || []));
    return () => { unsub(); unsubTyping(); updateDoc(roomRef, { typing: arrayRemove(user.email) }); };
  }, [roomId, user.email]);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs]);

  const send = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    await addDoc(collection(db, `rooms/${roomId}/messages`), {
      text, sender: user.email, senderName: userData.name || user.email.split('@')[0],
      timestamp: serverTimestamp(), readBy: [user.email]
    });
    setText('');
    clearTimeout(timeout.current);
    await updateDoc(doc(db, 'rooms', roomId), { typing: arrayRemove(user.email) });
  };

  const onType = async () => {
    await updateDoc(doc(db, 'rooms', roomId), { typing: arrayUnion(user.email) });
    clearTimeout(timeout.current);
    timeout.current = setTimeout(() => updateDoc(doc(db, 'rooms', roomId), { typing: arrayRemove(user.email) }), 3000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ flex: 1, overflowY: 'auto', padding: '15px' }}>
        {msgs.map(m => <Message key={m.id} message={m} currentUser={user.email} usersMap={usersMap} />)}
        <div ref={endRef} />
      </div>
      <TypingIndicator typing={typing} currentUser={user.email} usersMap={usersMap} />
      <form onSubmit={send} style={{ display: 'flex', padding: '10px', borderTop: '1px solid #ddd' }}>
        <input value={text} onChange={e => { setText(e.target.value); if (e.target.value) onType(); }} placeholder="Type..." style={{ flex: 1, padding: '10px', borderRadius: '4px', border: '1px solid #ddd' }} />
        <button type="submit" style={{ marginLeft: '8px', padding: '10px 16px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}>Send</button>
      </form>
    </div>
  );
};

export default ChatWindow;