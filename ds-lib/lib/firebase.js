import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
    apiKey: "AIzaSyCNBKntt3yCmPqXkELFCFXGwGfr3pprKBs",
    authDomain: "readstash-43bc7.firebaseapp.com",
    projectId: "readstash-43bc7",
    storageBucket: "readstash-43bc7.firebasestorage.app",
    messagingSenderId: "494898509812",
    appId: "1:494898509812:web:5d0a64aad7117128d2aba1",
};
export const isFirebaseConfigured = true;
function getApp() {
    return getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
}
let _auth = null;
let _db = null;
export function getFirebaseAuth() {
    if (!_auth)
        _auth = getAuth(getApp());
    return _auth;
}
export function getFirebaseDb() {
    if (!_db)
        _db = getFirestore(getApp());
    return _db;
}
