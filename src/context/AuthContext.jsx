import React, { createContext, useContext, useState, useEffect } from 'react';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    signInWithPopup,
    sendPasswordResetEmail,
    updateProfile
} from 'firebase/auth';
import { auth, googleProvider } from '../firebase.js';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
            if (firebaseUser) {
                setUser({
                    uid: firebaseUser.uid,
                    name: firebaseUser.displayName || firebaseUser.email.split('@')[0],
                    email: firebaseUser.email,
                    photo: firebaseUser.photoURL,
                    role: firebaseUser.email === 'admin@sandhyas.com' ? 'owner' : 'customer'
                });
            } else {
                setUser(null);
            }
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    const signup = async (name, email, password) => {
        try {
            const cred = await createUserWithEmailAndPassword(auth, email, password);
            await updateProfile(cred.user, { displayName: name });
            toast.success(`Welcome, ${name}!`);
            return cred.user;
        } catch (err) {
            toast.error(err.message.replace('Firebase: ', ''));
            return null;
        }
    };

    const login = async (email, password) => {
        try {
            const cred = await signInWithEmailAndPassword(auth, email, password);
            toast.success(`Welcome back!`);
            return cred.user;
        } catch (err) {
            toast.error(err.message.replace('Firebase: ', ''));
            return null;
        }
    };

    const loginWithGoogle = async () => {
        try {
            const cred = await signInWithPopup(auth, googleProvider);
            toast.success(`Welcome, ${cred.user.displayName}!`);
            return cred.user;
        } catch (err) {
            toast.error(err.message.replace('Firebase: ', ''));
            return null;
        }
    };

    const logout = async () => {
        try {
            await signOut(auth);
            toast.success('Logged out');
        } catch (err) {
            toast.error('Logout failed');
        }
    };

    const resetPassword = async (email) => {
        try {
            await sendPasswordResetEmail(auth, email);
            toast.success('Password reset email sent!');
            return true;
        } catch (err) {
            toast.error(err.message.replace('Firebase: ', ''));
            return false;
        }
    };

    return (
        <AuthContext.Provider value={{ user, loading, signup, login, loginWithGoogle, logout, resetPassword }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);