import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAMSKt07pGZllzucNQRVLuDROVywDbHQ9g",
  authDomain: "emier-9936f.firebaseapp.com",
  projectId: "emier-9936f",
  storageBucket: "emier-9936f.firebasestorage.app",
  messagingSenderId: "407972641948",
  appId: "1:407972641948:web:97ba379c1ac905b0ba4159",
  measurementId: "G-GEQS6W9CC6"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);