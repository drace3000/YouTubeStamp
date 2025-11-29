// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_API_KEY,
  authDomain: import.meta.env.VITE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_APP_ID,
  measurementId: import.meta.env.VITE_MEASUREMENT_ID
};

// Console logs for Firebase environment variables (development only)
if (import.meta.env.DEV) {
  console.log('VITE_API_KEY:', import.meta.env.VITE_API_KEY);
  console.log('VITE_AUTH_DOMAIN:', import.meta.env.VITE_AUTH_DOMAIN);
  console.log('VITE_PROJECT_ID:', import.meta.env.VITE_PROJECT_ID);
  console.log('VITE_STORAGE_BUCKET:', import.meta.env.VITE_STORAGE_BUCKET);
  console.log('VITE_MESSAGING_SENDER_ID:', import.meta.env.VITE_MESSAGING_SENDER_ID);
  console.log('VITE_APP_ID:', import.meta.env.VITE_APP_ID);
  console.log('VITE_MEASUREMENT_ID:', import.meta.env.VITE_MEASUREMENT_ID);
}

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics with error handling
let analytics;
try {
  if (typeof window !== 'undefined') {
    analytics = getAnalytics(app);
  }
} catch (error) {
  console.warn('Analytics not available:', error.message);
}

// Initialize Firestore
const db = getFirestore(app);

export { db, app, analytics };