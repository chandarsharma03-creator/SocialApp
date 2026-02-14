import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyDSIzqiK6cAcQZKwnxrOEYi8fFe1U277ZI',
  authDomain: 'socialapp-3234b.firebaseapp.com',
  projectId: 'socialapp-3234b',
  storageBucket: 'socialapp-3234b.firebasestorage.app',
  messagingSenderId: '1020823627691',
  appId: '1:1020823627691:android:9423f1f1adda88a79ed4ee',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
