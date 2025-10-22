// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBw1sY9jxERO_n2kQwXsnsQMXYnJ7y2jE8",
  authDomain: "pet-care-shop-82807.firebaseapp.com",
  projectId: "pet-care-shop-82807",
  storageBucket: "pet-care-shop-82807.firebasestorage.app",
  messagingSenderId: "584795142927",
  appId: "1:584795142927:web:f4dae75d51299ca63cdc7a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);