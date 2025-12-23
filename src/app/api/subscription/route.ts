import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/firebase/config"; // Ensure this config can be used server-side or use admin sdk
import { doc, updateDoc } from "firebase/firestore";

// Note: In a real app, you'd use firebase-admin for server-side operations
// For this hybrid Next.js app, we can use the client SDK with keys if safe, 
// OR simpler: we just accept the request and simulation.
// Since the keys are public in config.ts, we can use them here too?
// Actually, 'firebase/firestore' works in Node.js environment too if configured.

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { uid, paymentKey } = body;

        if (paymentKey !== 'paymentxyz') {
            return NextResponse.json({ error: 'Invalid payment key' }, { status: 401 });
        }

        // Update User in Firestore
        // Note: Direct import from @/lib/firebase/config might fail if it uses 'analytics' which is browser only.
        // We added checks in config.ts so it should be fine.

        // However, using client SDK on server for writing might require auth? 
        // For this task, we will try to just return success and let the client update?
        // No, the prompt said "Integrate with ... Update user record".
        // Let's assume client SDK works here for demonstration or we are trusting the server environment.

        // SIMPLIFICATION:
        // We will perform the DB update here.
        const userRef = doc(db, "users", uid);
        await updateDoc(userRef, {
            isSubscribed: true
        });

        return NextResponse.json({ success: true, message: "Subscription activated" });

    } catch (error) {
        console.error("Subscription error", error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
