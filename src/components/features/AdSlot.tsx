"use client";

import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";
import { useAuth } from "@/context/AuthContext";

interface AdSlotProps {
    placement: "top" | "bottom" | "in-feed" | "sidebar";
    className?: string;
}

export function AdSlot({ placement, className }: AdSlotProps) {
    const { userProfile } = useAuth();
    const isPremium = userProfile?.isSubscribed ?? false;
    const isInitialized = useRef(false);

    useEffect(() => {
        if (!isPremium && typeof window !== "undefined" && !isInitialized.current) {
            try {
                // @ts-ignore
                (window.adsbygoogle = window.adsbygoogle || []).push({});
                isInitialized.current = true;
            } catch (err) {
                console.error("AdSense error:", err);
            }
        }
    }, [isPremium]);

    // Hide ads for Premium users
    if (isPremium) {
        return null;
    }

    // Replace with your real Slot IDs from Google AdSense dashboard
    const slotId = process.env.NEXT_PUBLIC_ADSENSE_SLOT_ID || "1234567890";
    const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "ca-pub-XXXXXXXXXXXXXXXX";

    return (
        <div
            className={cn(
                "flex items-center justify-center overflow-hidden my-4",
                placement === "top" && "min-h-[90px]",
                placement === "bottom" && "min-h-[90px]",
                placement === "in-feed" && "min-h-[250px]",
                className
            )}
        >
            <div className="w-full text-center">
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest block mb-1">Advertisement</span>
                <ins className="adsbygoogle block"
                    style={{ display: "block" }}
                    data-ad-client={clientId}
                    data-ad-slot={slotId}
                    data-ad-format="auto"
                    data-full-width-responsive="true" />
            </div>
        </div>
    );
}
