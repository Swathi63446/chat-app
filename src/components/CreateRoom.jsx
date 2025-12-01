import React, { useState } from 'react';

const CreateRoom = ({ onCreate }) => {
  const [name, setName] = useState('');
  const submit = (e) => { e.preventDefault(); if (name.trim()) { onCreate(name); setName(''); } };
  return (
    <form onSubmit={submit} style={{ marginBottom: '20px' }}>
      <input placeholder="Room name" value={name} onChange={e => setName(e.target.value)} style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }} />
      <button type="submit" style={{ width: '100%', marginTop: '8px', padding: '8px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}>Create</button>
    </form>
  );
};

export default CreateRoom;