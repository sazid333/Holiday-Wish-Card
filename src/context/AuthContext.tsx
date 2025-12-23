"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
    onAuthStateChanged,
    User,
    signInWithPopup,
    signInWithRedirect, // Keeping for reference/fallback
    GoogleAuthProvider,
    getRedirectResult,
    signOut as firebaseSignOut,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile as firebaseUpdateProfile
} from "firebase/auth";
import { auth } from "@/lib/firebase/config";
import { createUserProfile, getUserProfile, UserProfile } from "@/lib/firebase/firebaseUtils";

interface AuthContextType {
    user: User | null;
    userProfile: UserProfile | null;
    loading: boolean;
    signInWithGoogle: () => Promise<void>;
    emailSignUp: (email: string, pass: string, name: string) => Promise<void>;
    emailSignIn: (email: string, pass: string) => Promise<void>;
    signOut: () => Promise<void>;
    refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

// Provider Component
export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Handle Redirect Result (Legacy/Mobile support if needed)
        getRedirectResult(auth).then(async (result) => {
            if (result && result.user) {
                let profile = await getUserProfile(result.user.uid);
                if (!profile) {
                    profile = await createUserProfile(result.user.uid, result.user.email);
                }
                setUserProfile(profile);
            }
        }).catch((error) => {
            console.error("Redirect login error:", error);
        });

        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                setUser(firebaseUser);
                let profile = await getUserProfile(firebaseUser.uid);
                if (!profile) {
                    profile = await createUserProfile(firebaseUser.uid, firebaseUser.email);
                }
                setUserProfile(profile);

                // Sync to Client Limits
                import("@/lib/client/limitUtils").then(({ syncLoginState, syncSubscription }) => {
                    syncLoginState(true);
                    syncSubscription(profile?.isSubscribed || false);
                });
            } else {
                setUser(null);
                setUserProfile(null);

                // Sync to Client Limits
                import("@/lib/client/limitUtils").then(({ syncLoginState, syncSubscription }) => {
                    syncLoginState(false);
                    syncSubscription(false);
                });
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const signInWithGoogle = async () => {
        const provider = new GoogleAuthProvider();
        try {
            await signInWithPopup(auth, provider);
        } catch (error: any) {
            if (error.code === 'auth/popup-closed-by-user') {
                console.log('User cancelled login.');
                return;
            }
            console.error("Error signing in with Google", error);
            throw error;
        }
    };

    const emailSignUp = async (email: string, pass: string, name: string) => {
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
            await firebaseUpdateProfile(userCredential.user, {
                displayName: name
            });
            // Profile creation is handled by the onAuthStateChanged listener
        } catch (error) {
            console.error("Error signing up", error);
            throw error;
        }
    };

    const emailSignIn = async (email: string, pass: string) => {
        try {
            await signInWithEmailAndPassword(auth, email, pass);
        } catch (error) {
            console.error("Error signing in", error);
            throw error;
        }
    };

    const signOut = async () => {
        try {
            await firebaseSignOut(auth);
        } catch (error) {
            console.error("Error signing out", error);
        }
    };

    const refreshProfile = async () => {
        if (user) {
            const profile = await getUserProfile(user.uid);
            setUserProfile(profile);
        }
    };

    return (
        <AuthContext.Provider value={{
            user,
            userProfile,
            loading,
            signInWithGoogle,
            emailSignUp,
            emailSignIn,
            signOut,
            refreshProfile
        }}>
            {children}
        </AuthContext.Provider>
    );
}

// Custom Hook
export const useAuth = () => useContext(AuthContext);
