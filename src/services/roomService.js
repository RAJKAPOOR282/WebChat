import { collection, addDoc, query, where, getDocs, doc, deleteDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase/firebase.js';

export const createRoom = async ({ roomName, ownerId, ownerName }) => {
  const roomCode = `${roomName.slice(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
  const roomRef = await addDoc(collection(db, 'rooms'), {
    roomCode,
    ownerId,
    ownerName,
    roomName,
    createdAt: serverTimestamp(),
    status: 'active'
  });
  return { roomId: roomRef.id, roomCode };
};

export const getRoomByCode = async (code) => {
  const roomQuery = query(collection(db, 'rooms'), where('roomCode', '==', code));
  const snapshot = await getDocs(roomQuery);
  return snapshot.docs.length ? { id: snapshot.docs[0].id, ...snapshot.docs[0].data() } : null;
};

export const deleteRoom = async (roomId) => {
  await deleteDoc(doc(db, 'rooms', roomId));
};

export const updateRoomLastActivity = async (roomId) => {
  await updateDoc(doc(db, 'rooms', roomId), { updatedAt: serverTimestamp() });
};
