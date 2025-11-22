// lib/firebaseClient.ts
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyDtV-u6vlxi6qgbl8HTtGynEEh_q3uYi1Q",
  authDomain: "dofurniture-c028c.firebaseapp.com",
  projectId: "dofurniture-c028c",
  storageBucket: "dofurniture-c028c.firebasestorage.app",
  messagingSenderId: "443069147608",
  appId: "1:443069147608:web:ea9b849191bf33aaff2aad",
  measurementId: "G-LMYNNGGDPF",
};


const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
