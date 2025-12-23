import { db } from "./config";
import { doc, getDoc, setDoc, updateDoc, increment, serverTimestamp } from "firebase/firestore";

export interface UserProfile {
    uid: string;
    email: string | null;
    isSubscribed: boolean;
    downloads: {
        used: number;
        limit: number;
    };
    createdAt: any;
}

// Create a new user profile document in Firestore
export const createUserProfile = async (uid: string, email: string | null) => {
    const userRef = doc(db, "users", uid);
    const snap = await getDoc(userRef);

    if (!snap.exists()) {
        const newProfile: UserProfile = {
            uid,
            email,
            isSubscribed: false,
            downloads: {
                used: 0,
                limit: 3 // Total 3 Free Downloads/Generations
            },
            createdAt: serverTimestamp()
        };
        await setDoc(userRef, newProfile);
        return newProfile;
    }
    return snap.data() as UserProfile;
};

// Get user profile
export const getUserProfile = async (uid: string) => {
    const userRef = doc(db, "users", uid);
    const snap = await getDoc(userRef);
    if (snap.exists()) {
        const data = snap.data() as UserProfile;

        // Hardcoded Admin/Premium Access for specific user
        if (data.email === "sazidhassan135@gmail.com") {
            return { ...data, isSubscribed: true };
        }

        return data;
    }
    return null;
};

// Check if user can download/generate
export const checkUsageQuota = async (uid: string): Promise<{ allowed: boolean; reason?: 'quota_exceeded' | 'needs_subscription' }> => {
    const profile = await getUserProfile(uid);
    if (!profile) return { allowed: false };

    // Subscribed users have no limits
    if (profile.isSubscribed) {
        return { allowed: true };
    }

    // Check global quota
    if (profile.downloads.used < profile.downloads.limit) {
        return { allowed: true };
    }

    return { allowed: false, reason: 'quota_exceeded' };
};

// Increment usage count
export const incrementUserUsage = async (uid: string) => {
    const userRef = doc(db, "users", uid);
    await updateDoc(userRef, {
        "downloads.used": increment(1)
    });
};

// Upgrade user to premium
export const upgradeUserToPremium = async (uid: string) => {
    const userRef = doc(db, "users", uid);
    await updateDoc(userRef, {
        isSubscribed: true
    });
};
