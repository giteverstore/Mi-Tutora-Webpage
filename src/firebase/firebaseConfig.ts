// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB0Tded_om7wqrhl94Q3WLFch3oZOoOywY",
  authDomain: "mi-tutora-61d14.firebaseapp.com",
  projectId: "mi-tutora-61d14",
  storageBucket: "mi-tutora-61d14.firebasestorage.app",
  messagingSenderId: "142350832160",
  appId: "1:142350832160:web:75e14b546902031605e245",
  measurementId: "G-FDN8PK1181"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);