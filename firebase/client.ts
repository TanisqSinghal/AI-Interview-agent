import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC5Vsxbsf6Ist1PCTjX1SbWmt-FYqv8tmI",
  authDomain: "interviewgpt-c9942.firebaseapp.com",
  projectId: "interviewgpt-c9942",
  storageBucket: "interviewgpt-c9942.firebasestorage.app",
  messagingSenderId: "996401965471",
  appId: "1:996401965471:web:93ef0a0ef6a4268fae35aa",
  measurementId: "G-27WX7NE5JC"
};

// Initialize Firebase
const app = !getApps.length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);

export const db = getFirestore(app);