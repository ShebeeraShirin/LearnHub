// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCKNFWZ71L6lNCGF1RZQS5pqBdqJxIkRAs",
  authDomain: "learnhub-9dff7.firebaseapp.com",
  projectId: "learnhub-9dff7",
  storageBucket: "learnhub-9dff7.firebasestorage.app",
  messagingSenderId: "451156916999",
  appId: "1:451156916999:web:a694b11e7c2f1054f323a2",
  measurementId: "G-YX9EYD210Y"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);