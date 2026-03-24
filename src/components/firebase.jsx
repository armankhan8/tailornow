import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
    apiKey: "AIzaSyBXyPRk3Rrb0APTo34TUR5urHgzdTvuWmk",
    authDomain: "tailorplatform.firebaseapp.com",
    projectId: "tailorplatform",
    storageBucket: "tailorplatform.firebasestorage.app",
    messagingSenderId: "375595759081",
    appId: "1:375595759081:web:52f38a33059023d616c778",
    measurementId: "G-YCTBMYLNKE"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;