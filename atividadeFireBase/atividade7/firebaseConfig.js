
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
const firebaseConfig = {
  apiKey: "AIzaSyB0i480pyOOoNYruvo3artLNvwuzDjwynI",
  authDomain: "provanative.firebaseapp.com",
  projectId: "provanative",
  storageBucket: "provanative.firebasestorage.app",
  messagingSenderId: "336821318738",
  appId: "1:336821318738:web:47db1bcb4157e43c181b8b",
  measurementId: "G-TS2ZCLR0J7"
};

export const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);