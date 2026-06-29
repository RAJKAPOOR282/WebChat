import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { collection, query, where, orderBy, getDocs } from 'firebase/firestore';
import { useAuth } from '../../context/AuthContext.jsx';
import { db } from '../../firebase/firebase.js';
import LoadingSpinner from '../../components/common/LoadingSpinner.jsx';
import { getInitials } from '../../utils/formatters.js';

export default function DashboardPage() {
  const { user } = useAuth();
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRooms = async () => {
      const roomsQuery = query(collection(db, 'rooms'), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(roomsQuery);
      setRooms(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    };
    fetchRooms();
  }, []);

  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-primary">Welcome back</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-950 dark:text-white">Hi, {user?.fullName || user?.email}</h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Create a private chat room or join with a room code instantly.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Link to="/create-room" className="inline-flex items-center justify-center rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-600">Create Room</Link>
            <Link to="/join-room" className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">Join Room</Link>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr]">
        <div className="space-y-6 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-primary/10 text-2xl text-primary">{getInitials(user?.fullName)}</div>
            <div>
              <p className="text-lg font-semibold text-slate-950 dark:text-white">{user?.fullName}</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">Member since {user?.createdAt?.toDate ? user.createdAt.toDate().toLocaleDateString() : 'your join date'}</p>
            </div>
          </div>
          <div className="grid gap-3 text-sm text-slate-600 dark:text-slate-300">
            <p><span className="font-semibold text-slate-900 dark:text-white">Username:</span> {user?.username || 'N/A'}</p>
            <p><span className="font-semibold text-slate-900 dark:text-white">Email:</span> {user?.email}</p>
            <p><span className="font-semibold text-slate-900 dark:text-white">Status:</span> {user?.isOnline ? 'Online' : 'Offline'}</p>
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Recent Rooms</h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Rooms created by the community and your recent activity.</p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200">{rooms.length} rooms</span>
          </div>
          {loading ? (
            <LoadingSpinner />
          ) : (
            <div className="mt-6 space-y-4">
              {rooms.length ? rooms.slice(0, 5).map((room) => (
                <Link key={room.id} to={`/chat/${room.id}`} className="block rounded-3xl border border-slate-200 bg-slate-50 p-4 transition hover:border-primary/50 hover:bg-white dark:border-slate-800 dark:bg-slate-900 dark:hover:border-primary/50 dark:hover:bg-slate-950">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-950 dark:text-white">{room.roomName}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">Code: {room.roomCode}</p>
                    </div>
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">Owner</span>
                  </div>
                </Link>
              )) : (
                <p className="text-sm text-slate-600 dark:text-slate-300">No active rooms yet. Create one to get started.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
