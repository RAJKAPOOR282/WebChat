import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button.jsx';
import InputField from '../../components/common/InputField.jsx';
import { getRoomByCode } from '../../services/roomService.js';
import toast from 'react-hot-toast';

export default function JoinRoomPage() {
  const [roomCode, setRoomCode] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleJoin = async (event) => {
    event.preventDefault();
    if (!roomCode) return;
    setLoading(true);
    try {
      const room = await getRoomByCode(roomCode.trim().toUpperCase());
      if (!room) {
        toast.error('Room code not found.');
        return;
      }
      navigate(`/chat/${room.id}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-3xl rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-950">
      <h1 className="text-2xl font-semibold text-slate-950 dark:text-white">Join a private room</h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Enter the room code shared by the owner to connect in real-time.</p>
      <form onSubmit={handleJoin} className="mt-8 space-y-5">
        <InputField label="Room code" value={roomCode} onChange={(e) => setRoomCode(e.target.value)} placeholder="ABC-1234" required />
        <Button type="submit" disabled={loading}>{loading ? 'Joining...' : 'Join Room'}</Button>
      </form>
    </section>
  );
}
