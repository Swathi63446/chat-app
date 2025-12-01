import React, { useState, useEffect } from 'react';
import { auth, db } from '../firebase.js';
import { signOut } from 'firebase/auth';
import { doc, updateDoc, onSnapshot, collection, query, where, addDoc } from 'firebase/firestore';
import ChatRoomList from '../components/ChatRoomList.jsx';
import ChatWindow from '../components/ChatWindow.jsx';
import CreateRoom from '../components/CreateRoom.jsx';
import OnlineUsers from '../components/OnlineUsers.jsx';
import ProfilePicture from '../components/ProfilePicture.jsx';

const Chat = ({ user }) => {
  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [userData, setUserData] = useState({});
  const [usersMap, setUsersMap] = useState({});

  useEffect(() => {
    const userRef = doc(db, 'users', user.uid);
    updateDoc(userRef, { online: true });

    const unsubUser = onSnapshot(userRef, s => s.exists() && setUserData(s.data()));
    const unsubUsers = onSnapshot(collection(db, 'users'), s => {
      const map = {};
      s.docs.forEach(d => { const data = d.data(); map[data.email] = { uid: d.id, name: data.name }; });
      setUsersMap(map);
    });
    const q = query(collection(db, 'rooms'), where('members', 'array-contains', user.email));
    const unsubRooms = onSnapshot(q, s => setRooms(s.docs.map(d => ({ id: d.id, ...d.data() }))));

    return () => {
      updateDoc(userRef, { online: false });
      unsubUser(); unsubUsers(); unsubRooms();
    };
  }, [user]);

  const createRoom = async (name) => {
    if (!name.trim()) return;
    const ref = await addDoc(collection(db, 'rooms'), { name, members: [user.email], typing: [], createdBy: user.email });
    setSelectedRoom({ id: ref.id, name });
  };

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <div style={{ width: '300px', background: '#f8f9fa', padding: '20px', borderRight: '1px solid #ddd' }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
          <ProfilePicture userId={user.uid} />
          <span style={{ marginLeft: '10px', fontWeight: 'bold' }}>{userData.name || user.email}</span>
          <button onClick={() => signOut(auth)} style={{ marginLeft: 'auto', padding: '5px 10px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px' }}>Logout</button>
        </div>
        <CreateRoom onCreate={createRoom} />
        <ChatRoomList rooms={rooms} onSelect={setSelectedRoom} selectedRoom={selectedRoom} />
        <OnlineUsers currentUserEmail={user.email} usersMap={usersMap} />
      </div>
      <div style={{ flex: 1 }}>
        {selectedRoom ? <ChatWindow roomId={selectedRoom.id} user={user} userData={userData} usersMap={usersMap} /> : <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', color: '#888' }}>Select a room</div>}
      </div>
    </div>
  );
};

export default Chat;