"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export function LandingPageInput() {
    const [prompt, setPrompt] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const router = useRouter();

    const { user, userProfile } = useAuth();

    const handleStart = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim()) return;

        // 1. Check Login
        if (!user) {
            router.push("/login");
            return;
        }

        // 2. Check Quota (if not premium)
        if (!userProfile?.isSubscribed) {
            // Assume the profile is already loaded since user is present (AuthContext handles this)
            // But we should be careful if profile is still loading.
            // For now, strict check:
            const used = userProfile?.downloads?.used || 0;
            const limit = userProfile?.downloads?.limit || 3;
            if (used >= limit) {
                alert("You have reached your free limit of 3 creations/downloads. Please upgrade to Premium!");
                router.push("/pricing");
                return;
            }
        }

        setIsGenerating(true);

        try {
            // Attempt to generate image
            const res = await fetch('/api/generate-image', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt })
            });

            const data = await res.json();

            if (data.success && data.imageUrl) {
                // VERIFY: Pre-fetch the image to ensure it actually loads before showing "Success"
                try {
                    const checkRes = await fetch(data.imageUrl);
                    if (!checkRes.ok) throw new Error("Image load failed");

                    // Success: Redirect with image
                    router.push(`/create?prompt=${encodeURIComponent(prompt)}&imageUrl=${encodeURIComponent(data.imageUrl)}&status=success`);
                } catch (verifyError) {
                    console.error("Image verification failed:", verifyError);
                    // Navigate to canvas with error (User can create manually)
                    router.push(`/create?prompt=${encodeURIComponent(prompt)}&status=error`);
                }
            } else {
                // API Error Fallback: Empty canvas
                console.error("API returned error, falling back to empty canvas");
                router.push(`/create?prompt=${encodeURIComponent(prompt)}&status=error`);
            }

        } catch (error) {
            // Network/Other Error Fallback: Empty canvas
            console.error("Network error during generation, falling back to empty canvas", error);
            router.push(`/create?prompt=${encodeURIComponent(prompt)}&status=error`);
        } finally {
            // Keep loading state until navigation happens? 
            // Actually, if we error, we navigate, so unmounting happens.
            // But if we stay on page (e.g. alert), we need to unset.
            // Since we always router.push, this is fine, but for safety:
            if (!user) setIsGenerating(false);
        }
    };

    return (
        <form
            onSubmit={handleStart}
            className="flex flex-col md:flex-row gap-3 max-w-lg mx-auto w-full items-center"
            suppressHydrationWarning
        >
            <div className="relative w-full">
                <Sparkles className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-holiday-gold animate-pulse" />
                <Input
                    placeholder="Describe your perfect wish (e.g. 'Funny poem for Dad')"
                    className="pl-9 h-12 rounded-full border-holiday-gold/30 bg-white/5 backdrop-blur-sm focus:bg-white/10 transition-all text-base"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    disabled={isGenerating}
                    suppressHydrationWarning
                />
            </div>
            <Button
                type="submit"
                size="lg"
                className="rounded-full px-8 h-12 bg-gradient-to-r from-holiday-red to-holiday-gold hover:shadow-lg hover:shadow-holiday-gold/20 w-full md:w-auto"
                disabled={isGenerating}
            >
                {isGenerating ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Please wait, AI is creating the card for you...
                    </>
                ) : (
                    "Create"
                )}
            </Button>
        </form>
    );
}
