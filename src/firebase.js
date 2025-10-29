// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCIIWQpI-l3UqaNsrjwH_WUcEnNenBZx7c",
  authDomain: "user-registration-21847.firebaseapp.com",
  projectId: "user-registration-21847",
  storageBucket: "user-registration-21847.firebasestorage.app",
  messagingSenderId: "564993077991",
  appId: "1:564993077991:web:482ace668f7e63d0936842",
  measurementId: "G-BDNVM2GF00",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Add Authentication
export const auth = getAuth(app);
