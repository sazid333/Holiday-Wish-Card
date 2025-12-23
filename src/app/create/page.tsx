"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CardEditor } from "@/components/features/CardEditor";
import { CardData } from "@/lib/data";
import { Loader2 } from "lucide-react";

function CreatePageContent() {
    const searchParams = useSearchParams();
    const prompt = searchParams.get("prompt");
    const imageUrl = searchParams.get("imageUrl");

    // Create a temporary "blank" card object
    const blankCard: CardData = {
        id: "custom",
        title: "Custom Card",
        category: "christmas", // Default category
        wishText: prompt || "Enter your wish here...", // Use prompt if available
        imageUrl: imageUrl || "", // Use image from generation if available, else empty (triggers solid bg)
    };

    return (
        <main className="min-h-screen pt-24 pb-12 px-4 bg-holiday-midnight text-white">
            <div className="container mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl font-serif font-bold text-holiday-gold mb-2">
                        Create Your Own
                    </h1>
                    <p className="text-muted-foreground">
                        Start from a blank canvas and make it yours.
                    </p>
                </div>

                <CardEditor card={blankCard} />
            </div>
        </main>
    );
}

export default function CreatePage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center bg-holiday-midnight text-holiday-gold">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="h-8 w-8 animate-spin" />
                    <p>Loading Editor...</p>
                </div>
            </div>
        }>
            <CreatePageContent />
        </Suspense>
    );
}
