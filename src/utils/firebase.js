import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY || "AIzaSyDFdmzn7fggoc4LZ6Zg_Yq_tsQbmYW9Pqw",
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN || "netflixgpt-49e9a.firebaseapp.com",
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID || "netflixgpt-49e9a",
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET || "netflixgpt-49e9a.appspot.com",
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID || "848054177861",
  appId: process.env.REACT_APP_FIREBASE_APP_ID || "1:848054177861:web:077e54234658f8a3ef532c",
  measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID || "G-0RMNDGDS4S",
};

const app = initializeApp(firebaseConfig);

isSupported()
  .then((supported) => {
    if (supported) getAnalytics(app);
  })
  .catch(() => {});

export const auth = getAuth(app);
