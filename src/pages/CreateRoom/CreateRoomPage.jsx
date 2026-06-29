import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import Button from '../../components/common/Button.jsx';
import InputField from '../../components/common/InputField.jsx';
import { createRoom } from '../../services/roomService.js';

export default function CreateRoomPage() {
  const { user } = useAuth();
  const [roomName, setRoomName] = useState('');
  const [loading, setLoading] = useState(false);
  const [roomCode, setRoomCode] = useState(null);
  const navigate = useNavigate();

  const handleCreate = async (event) => {
    event.preventDefault();
    if (!roomName) return;
    setLoading(true);
    try {
      const { roomId, roomCode: code } = await createRoom({ roomName, ownerId: user.uid, ownerName: user.fullName });
      setRoomCode(code);
      navigate(`/chat/${roomId}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-3xl rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-950">
      <h1 className="text-2xl font-semibold text-slate-950 dark:text-white">Create a private room</h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Build a secure room and share the room code with your participants.</p>
      <form onSubmit={handleCreate} className="mt-8 space-y-5">
        <InputField label="Room name" value={roomName} onChange={(e) => setRoomName(e.target.value)} placeholder="Team Connect" required />
        <Button type="submit" disabled={loading}>{loading ? 'Creating...' : 'Create Room'}</Button>
      </form>
      {roomCode && (
        <div className="mt-8 rounded-3xl bg-slate-50 p-5 dark:bg-slate-900">
          <p className="text-sm text-slate-600 dark:text-slate-300">Room created successfully.</p>
          <p className="mt-3 text-xl font-semibold text-slate-950 dark:text-white">Code: {roomCode}</p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Share this code with your participants to join the room.</p>
        </div>
      )}
    </section>
  );
}
