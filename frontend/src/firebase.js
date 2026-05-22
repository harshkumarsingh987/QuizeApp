 import { initializeApp } from "firebase/app";

import {
  getAuth,
  GoogleAuthProvider,
} from "firebase/auth";

import { getFirestore } from "firebase/firestore"; // ✅ ADD THIS

const firebaseConfig = {
  apiKey: "AIzaSyCo_GG6rkZJ7Q4A2617bklOEyV1p_sURSk",
  authDomain: "brainbattle-ai-786e8.firebaseapp.com",
  projectId: "brainbattle-ai-786e8",
  storageBucket: "brainbattle-ai-786e8.firebasestorage.app",
  messagingSenderId: "1046154797685",
  appId: "1:1046154797685:web:b124e227f8944669e90e3c",
  measurementId: "G-E6DY8K7G3V"
};

const app = initializeApp(firebaseConfig);

// AUTH
export const auth = getAuth(app);

// GOOGLE PROVIDER
export const provider = new GoogleAuthProvider();

// 🔥 FIRESTORE DB (FIX)
export const db = getFirestore(app);