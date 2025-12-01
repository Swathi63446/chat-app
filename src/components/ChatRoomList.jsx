import React from 'react';
import InviteUser from './InviteUser.jsx';

const ChatRoomList = ({ rooms, onSelect, selectedRoom }) => (
  <div>
    <h3 style={{ margin: '15px 0 10px', fontSize: '16px' }}>Rooms</h3>
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {rooms.map(r => (
        <li key={r.id} onClick={() => onSelect(r)} style={{
          padding: '10px', marginBottom: '5px', background: selectedRoom?.id === r.id ? '#e9ecef' : 'white',
          borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center'
        }}>
          <span style={{ flex: 1 }}>{r.name}</span>
          <InviteUser roomId={r.id} />
        </li>
      ))}
    </ul>
  </div>
);

export default ChatRoomList;