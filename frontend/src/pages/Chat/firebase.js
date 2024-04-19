// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBnPextX7nk7onT8RL5JW1gez3_xgJm6bc",
  authDomain: "borrowbuddies-c7b6e.firebaseapp.com",
  projectId: "borrowbuddies-c7b6e",
  storageBucket: "borrowbuddies-c7b6e.appspot.com",
  messagingSenderId: "818392559687",
  appId: "1:818392559687:web:775f05b87bfa6ae1d68162",
  measurementId: "G-CXT003N5YK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);