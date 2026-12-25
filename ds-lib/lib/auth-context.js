"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut as firebaseSignOut, } from "firebase/auth";
import { getFirebaseAuth, isFirebaseConfigured } from "./firebase";
const AuthContext = createContext({
    user: null,
    loading: true,
    configured: false,
    signIn: async () => { },
    signOut: async () => { },
});
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const auth = getFirebaseAuth();
        if (!auth) {
            setLoading(false);
            return;
        }
        return onAuthStateChanged(auth, (u) => {
            setUser(u);
            setLoading(false);
        });
    }, []);
    const signIn = async () => {
        const auth = getFirebaseAuth();
        if (!auth)
            return;
        const provider = new GoogleAuthProvider();
        await signInWithPopup(auth, provider);
    };
    const signOut = async () => {
        const auth = getFirebaseAuth();
        if (!auth)
            return;
        await firebaseSignOut(auth);
    };
    return (_jsx(AuthContext.Provider, { value: { user, loading, configured: isFirebaseConfigured, signIn, signOut }, children: children }));
}
export const useAuth = () => useContext(AuthContext);
