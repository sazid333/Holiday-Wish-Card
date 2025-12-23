import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
    apiKey: "AIzaSyB8U_8mMZm0-hxWRtgTqBxetV4LepthR9M",
    authDomain: "wish-card-c353e.firebaseapp.com",
    projectId: "wish-card-c353e",
    storageBucket: "wish-card-c353e.firebasestorage.app",
    messagingSenderId: "525302466662",
    appId: "1:525302466662:web:6b22536fa8ef222ae145a7",
    measurementId: "G-TQ6V0YJ78H"
};

// Initialize Firebase (Singleton pattern to avoid re-initialization)
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

let analytics;
if (typeof window !== "undefined") {
    isSupported().then((supported) => {
        if (supported) {
            analytics = getAnalytics(app);
        }
    });
}

export { app, auth, db, analytics };
