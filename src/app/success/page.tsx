"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { syncSubscription } from "@/lib/client/limitUtils";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Loader2 } from "lucide-react";

function SuccessContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { user, refreshProfile } = useAuth();
    const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

    useEffect(() => {
        const activateSubscription = async () => {
            if (!user) return;

            try {
                // Call our API to update Firestore
                const res = await fetch("/api/subscription", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        uid: user.uid,
                        paymentKey: "paymentxyz" // Internal key used by our API
                    })
                });

                if (res.ok) {
                    // 1. Update LocalStorage immediately for instant feedback
                    syncSubscription(true);

                    // 2. Refresh Auth Context to get latest claims/profile
                    await refreshProfile();

                    setStatus('success');

                    // Auto-redirect after 3 seconds
                    setTimeout(() => router.push('/create'), 3000);
                } else {
                    console.error("Subscription activation failed");
                    setStatus('error');
                }
            } catch (err) {
                console.error("Error activating subscription:", err);
                setStatus('error');
            }
        };

        if (user) {
            activateSubscription();
        }
    }, [user, router, refreshProfile]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-holiday-midnight text-white px-4">
            <div className="max-w-md w-full text-center space-y-6 p-8 rounded-2xl bg-white/5 border border-holiday-gold/30 backdrop-blur-sm">

                {status === 'loading' && (
                    <div className="flex flex-col items-center gap-4">
                        <Loader2 className="h-12 w-12 text-holiday-gold animate-spin" />
                        <h1 className="text-2xl font-serif font-bold">Verifying Payment...</h1>
                        <p className="text-muted-foreground">Please wait while we unlock your premium features.</p>
                    </div>
                )}

                {status === 'success' && (
                    <div className="flex flex-col items-center gap-4 animate-in zoom-in duration-500">
                        <div className="h-16 w-16 rounded-full bg-green-500/20 flex items-center justify-center mb-2">
                            <CheckCircle2 className="h-10 w-10 text-green-500" />
                        </div>
                        <h1 className="text-3xl font-serif font-bold text-holiday-gold">Payment Successful!</h1>
                        <p className="text-lg">You are now a <span className="text-holiday-gold font-bold">Premium Member</span>.</p>
                        <p className="text-sm text-muted-foreground">Redirecting you to the studio...</p>
                        <Button
                            className="mt-4 w-full bg-holiday-gold text-holiday-midnight hover:bg-white"
                            onClick={() => router.push('/create')}
                        >
                            Start Creating Now
                        </Button>
                    </div>
                )}

                {status === 'error' && (
                    <div className="flex flex-col items-center gap-4">
                        <h1 className="text-2xl font-bold text-red-500">Something went wrong</h1>
                        <p className="text-muted-foreground">We couldn't activate your subscription automatically.</p>
                        <Button
                            variant="outline"
                            onClick={() => window.location.reload()}
                        >
                            Try Again
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default function SuccessPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center bg-holiday-midnight text-holiday-gold">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        }>
            <SuccessContent />
        </Suspense>
    );
}
