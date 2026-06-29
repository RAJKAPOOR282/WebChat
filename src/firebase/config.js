import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

const placeholderPatterns = [/^your_/, /^replace_?/, /^your_project_id/];
const isEnvValueValid = (value) => {
  if (!value) return false;
  const normalized = value.toString().toLowerCase();
  return !placeholderPatterns.some((pattern) => pattern.test(normalized));
};

const invalidKeys = Object.entries(firebaseConfig)
  .filter(([, value]) => !isEnvValueValid(value))
  .map(([key]) => key);

const isFirebaseConfigValid = invalidKeys.length === 0;
let app = null;
let auth = null;
let db = null;
let storage = null;
let firebaseValidationError = '';

if (!isFirebaseConfigValid) {
  firebaseValidationError = `Firebase config invalid or missing for: ${invalidKeys.join(', ')}`;
  console.error('Firebase config is missing or incomplete. Create a .env file with VITE_FIREBASE_ variables.', firebaseValidationError);
} else {
  try {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
    storage = getStorage(app);
  } catch (error) {
    firebaseValidationError = `Firebase initialization failed: ${error.message}`;
    console.error('Firebase initialization failed:', error);
  }
}

export const firebaseInitialized = Boolean(app && auth && db && storage);
export const firebaseError = firebaseValidationError;
export { auth, db, storage };
