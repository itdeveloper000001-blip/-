import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Placeholder for manual setup or future automated setup
const firebaseConfig = {
  apiKey: "AI_STUDIO_MOCK",
  authDomain: "local-experience.firebaseapp.com",
  projectId: "local-experience",
  storageBucket: "local-experience.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
