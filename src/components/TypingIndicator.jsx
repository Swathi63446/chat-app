import React from 'react';

const TypingIndicator = ({ typing, currentUser, usersMap }) => {
  const others = typing.filter(e => e !== currentUser);
  if (!others.length) return null;
  const names = others.map(e => usersMap[e]?.name || e.split('@')[0]);
  return <div style={{ padding: '8px 15px', fontStyle: 'italic', color: '#666' }}>{names.join(', ')} typing...</div>;
};

export default TypingIndicator;