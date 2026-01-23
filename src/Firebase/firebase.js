// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDqAdwz6ICfuPAE2Q3jsZgA01jKYgtURVg",
  authDomain: "job-prtal-2a357.firebaseapp.com",
  projectId: "job-prtal-2a357",
  storageBucket: "job-prtal-2a357.firebasestorage.app",
  messagingSenderId: "838180787067",
  appId: "1:838180787067:web:84cfd9a29e2ba6336fe3de"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
 export const auth = getAuth(app)