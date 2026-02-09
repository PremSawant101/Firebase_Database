// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDs-MpC0FWDg7ir0ZMRKkKh6wkb8xPxObo",
  authDomain: "my-web-84739.firebaseapp.com",
  databaseURL: "https://my-web-84739-default-rtdb.firebaseio.com",
  projectId: "my-web-84739",
  storageBucket: "my-web-84739.firebasestorage.app",
  messagingSenderId: "1001438731187",
  appId: "1:1001438731187:web:eb2bdcd870a1cd4494c9c6",
  measurementId: "G-QPJM1SRJW7"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
