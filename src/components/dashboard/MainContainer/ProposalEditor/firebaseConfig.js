// firebaseConfig.js

import { getStorage } from 'firebase/storage';
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Your Firebase configuration object
const firebaseConfig = {
    apiKey: "AIzaSyBXM4idSK12kq3gPxKTL7rZz7DLW1qA5sY",
    authDomain: "my-project-47e7f.firebaseapp.com",
    projectId: "my-project-47e7f",
    storageBucket: "my-project-47e7f.firebasestorage.app",
    messagingSenderId: "259622255353",
    appId: "1:259622255353:web:4edb766634508da8c90028",
    measurementId: "G-NB1ZQ90992"
  };

// Initialize Firebase
// const app = initializeApp(firebaseConfig);

// Get a reference to the storage service
const app = initializeApp(firebaseConfig);
const storage = getStorage(app);

// Initialize Firebase

const analytics = getAnalytics(app);

export { storage };