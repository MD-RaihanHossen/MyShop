// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC0ICvXZT8zZQ0FSLJjS9UWfj3YgBDYur4",
  authDomain: "vanstreetbd.firebaseapp.com",
  projectId: "vanstreetbd",
  storageBucket: "vanstreetbd.firebasestorage.app",
  messagingSenderId: "411730915944",
  appId: "1:411730915944:web:bca53429ddc13d4eeb81dd",
  measurementId: "G-4VX37EN15F"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);

export default auth;