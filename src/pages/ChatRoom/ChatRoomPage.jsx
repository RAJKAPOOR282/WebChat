import { useEffect, useMemo, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { doc, getDoc, collection, query, where, orderBy, onSnapshot, addDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../firebase/firebase.js';
import Button from '../../components/common/Button.jsx';
import { formatTimestamp, getInitials } from '../../utils/formatters.js';
import { FiSend, FiTrash2, FiUsers } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function ChatRoomPage() {
  const { roomId } = useParams();
  const { user } = useAuth();
  const [room, setRoom] = useState(null);
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [typing, setTyping] = useState(false);
  const [search, setSearch] = useState('');
  const [matched, setMatched] = useState([]);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  const filteredMessages = useMemo(() => {
    if (!search) return messages;
    return messages.filter((item) => item.message.toLowerCase().includes(search.toLowerCase()));
  }, [messages, search]);

  useEffect(() => {
    const fetchRoom = async () => {
      const roomDoc = await getDoc(doc(db, 'rooms', roomId));
      if (!roomDoc.exists()) {
        toast.error('Room not found.');
        navigate('/dashboard');
        return;
      }
      setRoom({ id: roomDoc.id, ...roomDoc.data() });
      setLoading(false);
    };

    const unsubscribeMessages = onSnapshot(
      query(collection(db, 'messages'), where('roomId', '==', roomId), orderBy('timestamp', 'asc')),
      (snapshot) => {
        setMessages(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      }
    );

    fetchRoom();
    return () => unsubscribeMessages();
  }, [roomId, navigate]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [filteredMessages]);

  const handleSend = async (event) => {
    event.preventDefault();
    if (!message.trim()) return;
    await addDoc(collection(db, 'messages'), {
      roomId,
      senderId: user.uid,
      senderName: user.fullName,
      message: message.trim(),
      timestamp: serverTimestamp()
    });
    setMessage('');
  };

  const leaveRoom = () => {
    navigate('/dashboard');
    toast.success('You left the room.');
  };

  const deleteRoom = async () => {
    if (room?.ownerId !== user.uid) return;
    await updateDoc(doc(db, 'rooms', roomId), { status: 'deleted' });
    toast.success('Room deleted successfully.');
    navigate('/dashboard');
  };

  if (loading) return <div className="min-h-[60vh] flex items-center justify-center">Loading chat room...</div>;

  return (
    <div className="space-y-6">
      <header className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-primary">Room code</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-950 dark:text-white">{room?.roomName}</h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Invite users with code: <span className="font-semibold text-slate-900 dark:text-white">{room?.roomCode}</span></p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button onClick={leaveRoom}>Leave Room</Button>
            {room?.ownerId === user.uid && (
              <button onClick={deleteRoom} className="inline-flex items-center justify-center rounded-2xl border border-red-500 bg-red-500/10 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-500/20">Delete Room</button>
            )}
          </div>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1.8fr_1fr]">
        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-950">
          <div className="mb-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
              <FiUsers className="text-primary" />
              <span>{messages.length} messages</span>
            </div>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search messages" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-900 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
          </div>
          <div className="max-h-[55vh] space-y-4 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-700">
            {filteredMessages.map((item) => (
              <div key={item.id} className={`rounded-3xl border p-4 ${item.senderId === user.uid ? 'bg-primary/5 border-blue-200 dark:bg-blue-500/10 dark:border-blue-500/20' : 'bg-slate-50 border-slate-200 dark:bg-slate-900 dark:border-slate-800'}`}>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-200 text-sm font-semibold text-slate-900 dark:bg-slate-800 dark:text-slate-100">{getInitials(item.senderName)}</div>
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">{item.senderName}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{formatTimestamp(item.timestamp)}</p>
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-700 dark:text-slate-200">{item.message}</p>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          <form onSubmit={handleSend} className="mt-6 flex items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900">
            <input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Type a message..." className="w-full rounded-2xl border border-transparent bg-transparent px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100" />
            <button type="submit" disabled={!message.trim()} className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white transition hover:bg-blue-600 disabled:opacity-60">
              <FiSend size={18} />
            </button>
          </form>
        </section>

        <aside className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-950">
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Room activity</h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Typing indicator and online presence keep your room alive.</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-900 dark:text-slate-300">
              <p><span className="font-semibold text-slate-900 dark:text-white">Owner:</span> {room?.ownerName}</p>
              <p className="mt-2"><span className="font-semibold text-slate-900 dark:text-white">Room code:</span> {room?.roomCode}</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-900 dark:text-slate-300">
              <p>Participants can join with the room code and chat instantly.</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
