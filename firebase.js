
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAHsG3MY1a6-0lrb5biFWd3A1F6kuiRCCs",
  authDomain: "travelnest-36f7d.firebaseapp.com",
  projectId: "travelnest-36f7d",
  storageBucket: "travelnest-36f7d.firebasestorage.app",
  messagingSenderId: "310899271811",
  appId: "1:310899271811:web:5ceed74cf30a089efdd3b6",
  measurementId: "G-0TEJNXHPVY"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
