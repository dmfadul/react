import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDjccXy4do_kMGEVJdCSfMxQ8L8t3jsfeI",
  authDomain: "react-cadastro-login.firebaseapp.com",
  projectId: "react-cadastro-login",
  storageBucket: "react-cadastro-login.firebasestorage.app",
  messagingSenderId: "622129910550",
  appId: "1:622129910550:web:8f8c3b7fce7e3de3f7b637"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
