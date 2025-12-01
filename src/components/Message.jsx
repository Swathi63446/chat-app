import React from 'react';
import ProfilePicture from './ProfilePicture.jsx';

const Message = ({ message, currentUser, usersMap }) => {
  const own = message.sender === currentUser;
  const info = usersMap[message.sender] || {};
  const time = message.timestamp?.toDate?.().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) || '';
  return (
    <div style={{ display: 'flex', justifyContent: own ? 'flex-end' : 'flex-start', margin: '8px 0' }}>
      {!own && <ProfilePicture userId={info.uid} size="small" />}
      <div style={{
        maxWidth: '70%', padding: '10px 14px', borderRadius: '18px',
        background: own ? '#d1f4cd' : '#fff', boxShadow: '0 1px 2px rgba(0,0,0,0.1)'
      }}>
        <div style={{ fontSize: '12px', color: '#666' }}>{message.senderName} <span style={{ float: 'right' }}>{time}</span></div>
        <p style={{ margin: '4px 0 0' }}>{message.text}</p>
        {own && <span style={{ fontSize: '10px', color: message.readBy?.length > 1 ? '#007bff' : '#888', position: 'absolute', bottom: '4px', right: '8px' }}>
          {message.readBy?.length > 1 ? 'Seen' : 'Sent'}
        </span>}
      </div>
      {own && <ProfilePicture userId={info.uid} size="small" />}
    </div>
  );
};

export default Message;