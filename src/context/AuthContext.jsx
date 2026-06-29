import { createContext, useContext, useEffect, useState } from 'react';
import { auth, db, storage } from '../firebase/firebase.js';
import { firebaseInitialized } from '../firebase/config.js';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  sendPasswordResetEmail,
  updateProfile,
  sendEmailVerification
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp, updateDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import toast from 'react-hot-toast';

const AuthContext = createContext({});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [configError, setConfigError] = useState(!firebaseInitialized);

  useEffect(() => {
    if (!firebaseInitialized) {
      setLoading(false);
      setConfigError(true);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        const userRef = doc(db, 'users', currentUser.uid);
        const userDoc = await getDoc(userRef);
        if (userDoc.exists()) {
          setUser({ uid: currentUser.uid, email: currentUser.email, ...userDoc.data() });
        } else {
          setUser({ uid: currentUser.uid, email: currentUser.email, displayName: currentUser.displayName, photoURL: currentUser.photoURL });
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const register = async ({ fullName, username, email, password }) => {
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      await sendEmailVerification(result.user);
      await updateProfile(result.user, { displayName: fullName });
      const userData = {
        uid: result.user.uid,
        fullName,
        username,
        email,
        photoURL: '',
        createdAt: serverTimestamp(),
        lastSeen: serverTimestamp(),
        isOnline: true
      };
      await setDoc(doc(db, 'users', result.user.uid), userData);
      setUser({ uid: result.user.uid, ...userData });
      toast.success('Account created! Verify your email to continue.');
      return result.user;
    } catch (error) {
      toast.error(error.message);
      throw error;
    }
  };

  const login = async (email, password) => {
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      await updateDoc(doc(db, 'users', result.user.uid), {
        lastSeen: serverTimestamp(),
        isOnline: true
      });
      return result.user;
    } catch (error) {
      toast.error(error.message);
      throw error;
    }
  };

  const logout = async () => {
    try {
      if (user?.uid) {
        await updateDoc(doc(db, 'users', user.uid), {
          lastSeen: serverTimestamp(),
          isOnline: false
        });
      }
      await signOut(auth);
      setUser(null);
    } catch (error) {
      toast.error(error.message);
      throw error;
    }
  };

  const resetPassword = async (email) => {
    try {
      await sendPasswordResetEmail(auth, email);
      toast.success('Password reset email sent.');
    } catch (error) {
      toast.error(error.message);
      throw error;
    }
  };

  const updateProfileData = async ({ fullName, username, photoFile }) => {
    try {
      const updates = {};
      if (photoFile) {
        const storageRef = ref(storage, `profileImages/${user.uid}/${photoFile.name}`);
        const snapshot = await uploadBytes(storageRef, photoFile);
        const downloadURL = await getDownloadURL(snapshot.ref);
        updates.photoURL = downloadURL;
      }
      if (fullName) updates.fullName = fullName;
      if (username) updates.username = username;
      await updateDoc(doc(db, 'users', user.uid), updates);
      if (updates.photoURL || fullName) {
        await updateProfile(auth.currentUser, {
          displayName: fullName || auth.currentUser.displayName,
          photoURL: updates.photoURL || auth.currentUser.photoURL
        });
      }
      setUser((prev) => ({ ...prev, ...updates }));
      toast.success('Profile updated successfully.');
    } catch (error) {
      toast.error(error.message);
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout, resetPassword, updateProfileData }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
