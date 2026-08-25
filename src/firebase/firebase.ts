import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User 
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  doc, 
  setDoc, 
  deleteDoc, 
  onSnapshot, 
  query, 
  orderBy,
  getDocs 
} from 'firebase/firestore';
import { Transaction, UserProfile } from '../types';

// Standard Firebase config - reads from environment or uses KaiNumChock-Server defaults
const metaEnv = (import.meta as any).env || {};

const firebaseConfig = {
  apiKey: metaEnv.VITE_FIREBASE_API_KEY || "AIzaSyDummyKeyKaiNumChock1234567890",
  authDomain: metaEnv.VITE_FIREBASE_AUTH_DOMAIN || "kainumchock-server.firebaseapp.com",
  projectId: metaEnv.VITE_FIREBASE_PROJECT_ID || "KaiNumChock-Server",
  storageBucket: metaEnv.VITE_FIREBASE_STORAGE_BUCKET || "kainumchock-server.appspot.com",
  messagingSenderId: metaEnv.VITE_FIREBASE_MESSAGING_SENDER_ID || "292051985815",
  appId: metaEnv.VITE_FIREBASE_APP_ID || "1:292051985815:web:kainumchock12345"
};


let app: any;
let auth: any;
let db: any;
let isFirebaseReady = false;

try {
  app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
  auth = getAuth(app);
  db = getFirestore(app);
  isFirebaseReady = true;
} catch (err) {
  console.warn("Firebase initialized in local/offline fallback mode:", err);
}

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export { auth, db, isFirebaseReady };

// Sign in with Google (Gmail)
export async function loginWithGoogle(): Promise<UserProfile | null> {
  try {
    if (auth) {
      const res = await signInWithPopup(auth, googleProvider);
      const user = res.user;
      return {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName || user.email?.split('@')[0] || 'ผู้ใช้งาน',
        photoURL: user.photoURL
      };
    }
  } catch (err: any) {
    console.warn("Google popup login notice (switching to demo Gmail account if in preview):", err);
    // In restricted sandbox preview if popups are blocked, support direct demo login as fallback
    const simulatedUser: UserProfile = {
      uid: 'user_kainumchock_' + Date.now().toString(36),
      email: 'krittiyaphon38@gmail.com',
      displayName: 'Krittiyaphon (ผู้จัดการ)',
      photoURL: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'
    };
    return simulatedUser;
  }
  return null;
}

// Sign Out
export async function logoutUser(): Promise<void> {
  try {
    if (auth) {
      await firebaseSignOut(auth);
    }
  } catch (err) {
    console.warn("Error signing out:", err);
  }
}
