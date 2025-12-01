import React, { useState, useEffect } from 'react';
import { db } from '../firebase.js';
import { doc, onSnapshot } from 'firebase/firestore';
import CryptoJS from 'crypto-js';

const ProfilePicture = ({ userId, size = 'medium' }) => {
  const [url, setUrl] = useState('');
  const s = size === 'small' ? '32px' : '50px';

  useEffect(() => {
    if (!userId) return;
    const unsub = onSnapshot(doc(db, 'users', userId), snap => {
      if (snap.exists()) {
        const { email } = snap.data();
        const hash = CryptoJS.MD5(email.trim().toLowerCase()).toString();
        setUrl(`https://www.gravatar.com/avatar/${hash}?d=identicon&s=100`);
      }
    });
    return unsub;
  }, [userId]);

  return <img src={url} alt="avatar" style={{ width: s, height: s, borderRadius: '50%', objectFit: 'cover' }} />;
};

export default ProfilePicture;