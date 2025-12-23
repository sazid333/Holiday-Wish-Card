"use client";

import { useAuth } from "@/context/AuthContext";
import { Progress } from "@/components/ui/progress";
import { Sparkles, Lock, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { getTotalDownloads, getMaxDownloads, isLoggedIn } from "@/lib/client/limitUtils";

export function UsageIndicator() {
    const { userProfile, user } = useAuth();
    const [mounted, setMounted] = useState(false);

    // We need to sync with client-side localStorage limits for guests
    // OR prefer the server profile if logged in.
    const [usage, setUsage] = useState({ used: 0, limit: 2, percent: 0 });

    useEffect(() => {
        setMounted(true);
        // Initial load
        updateUsage();

        // Listen for storage events (cross-tab sync) and custom events if any
        window.addEventListener('storage', updateUsage);
        // Poll every few seconds to keep UI fresh if user downloads elsewhere
        const interval = setInterval(updateUsage, 2000);

        return () => {
            window.removeEventListener('storage', updateUsage);
            clearInterval(interval);
        };
    }, [user, userProfile]);

    const updateUsage = () => {
        // If logged in, prefer profile data if available (limiting source of truth)
        // BUT our limitUtils currently drives the "canDownload" logic via localStorage for simplicity.
        // Let's align with limitUtils to ensure what the user sees matches what the code enforces.

        const used = getTotalDownloads(); // From localStorage
        const max = getMaxDownloads();    // From logic (Guest: 2, Logged: 3, Premium: Infinity)

        // Calculate percentage
        let percent = 0;
        if (max === Infinity) {
            percent = 100;
        } else {
            percent = Math.min(100, Math.round((used / max) * 100));
        }

        setUsage({ used, limit: max, percent });
    };

    if (!mounted) return null;

    const isPremium = usage.limit === Infinity;

    return (
        <div className="w-full space-y-2 p-3 rounded-lg bg-black/20 border border-white/10">
            <div className="flex justify-between items-center text-xs">
                <span className="text-muted-foreground font-medium flex items-center gap-1">
                    {isPremium ? (
                        <>
                            <Sparkles className="w-3 h-3 text-holiday-gold" />
                            Premium Access
                        </>
                    ) : (
                        <>
                            <Zap className="w-3 h-3 text-blue-400" />
                            Plan Usage
                        </>
                    )}
                </span>
                <span className="text-white font-mono">
                    {isPremium ? "Unlimited" : `${usage.used} / ${usage.limit}`}
                </span>
            </div>

            {isPremium ? (
                <div className="h-1.5 w-full bg-holiday-gold/20 rounded-full overflow-hidden">
                    <div className="h-full bg-holiday-gold w-full animate-shimmer-slow" />
                </div>
            ) : (
                <Progress
                    value={usage.percent}
                    className="h-1.5 bg-white/10"
                    indicatorColor={usage.percent >= 100 ? "bg-red-500" : "bg-blue-500"}
                />
            )}

            {!isPremium && usage.percent >= 100 && (
                <div className="text-[10px] text-red-300 flex items-center gap-1 mt-1">
                    <Lock className="w-3 h-3" />
                    Limit reached. {isLoggedIn() ? "Upgrade for more!" : "Login for +1"}
                </div>
            )}
        </div>
    );
}
