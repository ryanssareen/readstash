import { Auth } from "firebase/auth";
import { Firestore } from "firebase/firestore";
export declare const isFirebaseConfigured = true;
export declare function getFirebaseAuth(): Auth;
export declare function getFirebaseDb(): Firestore;
