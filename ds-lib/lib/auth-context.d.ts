import { ReactNode } from "react";
import { User } from "firebase/auth";
interface AuthContextType {
    user: User | null;
    loading: boolean;
    configured: boolean;
    signIn: () => Promise<void>;
    signOut: () => Promise<void>;
}
export declare function AuthProvider({ children }: {
    children: ReactNode;
}): import("react/jsx-runtime").JSX.Element;
export declare const useAuth: () => AuthContextType;
export {};
