import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';
import PublicRoute from './routes/PublicRoute.jsx';
import LandingPage from './pages/Landing/LandingPage.jsx';
import LoginPage from './pages/Login/LoginPage.jsx';
import RegisterPage from './pages/Register/RegisterPage.jsx';
import DashboardPage from './pages/Dashboard/DashboardPage.jsx';
import CreateRoomPage from './pages/CreateRoom/CreateRoomPage.jsx';
import JoinRoomPage from './pages/JoinRoom/JoinRoomPage.jsx';
import ChatRoomPage from './pages/ChatRoom/ChatRoomPage.jsx';
import ProfilePage from './pages/Profile/ProfilePage.jsx';
import SettingsPage from './pages/Settings/SettingsPage.jsx';
import NotFoundPage from './pages/NotFound/NotFoundPage.jsx';
import FirebaseErrorPage from './pages/FirebaseError/FirebaseErrorPage.jsx';
import Layout from './components/layout/Layout.jsx';
import { firebaseInitialized, firebaseError } from './firebase/config.js';

function App() {
  if (!firebaseInitialized) {
    return (
      <div className="min-h-screen bg-surface text-slate-900 dark:bg-surfaceDark dark:text-white">
        <FirebaseErrorPage message={firebaseError} />
      </div>
    );
  }

  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-surface text-slate-900 dark:bg-surfaceDark dark:text-white">
          <Layout>
            <Routes>
              <Route element={<PublicRoute />}>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
              </Route>
              <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/create-room" element={<CreateRoomPage />} />
                <Route path="/join-room" element={<JoinRoomPage />} />
                <Route path="/chat/:roomId" element={<ChatRoomPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/settings" element={<SettingsPage />} />
              </Route>
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Layout>
        </div>
      </Router>
      <Toaster position="top-right" />
    </AuthProvider>
  );
}

export default App;
