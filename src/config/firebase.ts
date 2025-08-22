import { initializeApp } from 'firebase/app';
 import {getAuth} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
// Optionally import the services that you want to use

// import {...} from 'firebase/database';
// import {...} from 'firebase/firestore';
// import {...} from 'firebase/functions';
// import {...} from 'firebase/storage';

// Initialize Firebase
const firebaseConfig = {
   apiKey: "AIzaSyC5DbPfITN58vuxay0fto8Q9qwTfh4w0Mw",
  authDomain: "smart-e-commerce-c5b83.firebaseapp.com",
  projectId: "smart-e-commerce-c5b83",
  storageBucket: "smart-e-commerce-c5b83.firebasestorage.app",
  messagingSenderId: "421581275004",
  appId: "1:421581275004:web:6c5e299ebd9eb224926ef9"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app)
export const db = getFirestore(app)

export {auth}
// For more information on how to access Firebase in your project,
// see the Firebase documentation: https://firebase.google.com/docs/web/setup#access-firebase
