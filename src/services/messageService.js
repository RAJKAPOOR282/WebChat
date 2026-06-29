import { collection, addDoc, query, where, orderBy, getDocs, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase/firebase.js';

export const sendMessage = async ({ roomId, senderId, senderName, message }) => {
  await addDoc(collection(db, 'messages'), {
    roomId,
    senderId,
    senderName,
    message,
    timestamp: serverTimestamp()
  });
};

export const getRoomMessages = async (roomId) => {
  const messagesQuery = query(collection(db, 'messages'), where('roomId', '==', roomId), orderBy('timestamp', 'asc'));
  const snapshot = await getDocs(messagesQuery);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};
