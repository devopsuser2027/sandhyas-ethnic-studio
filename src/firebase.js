import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyDYR3Ofl5aNIDg0w6MXQ3-vcHdzc49t5zI",
    authDomain: "sandhyas-ethnic-studio.firebaseapp.com",
    projectId: "sandhyas-ethnic-studio",
    storageBucket: "sandhyas-ethnic-studio.firebasestorage.app",
    messagingSenderId: "283084984830",
    appId: "1:283084984830:web:05e70d8a34c652f183f0af",
    measurementId: "G-1MWXCQDXPB"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export default app;