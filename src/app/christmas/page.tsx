import { getDynamicCards } from "@/lib/server/cardUtils";
import { CardGrid } from "@/components/features/CardGrid";
import { AdSlot } from "@/components/features/AdSlot";
import { LandingPageInput } from "@/components/features/LandingPageInput";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Christmas Cards - Holiday Wishes",
    description: "Send merry Christmas wishes with our AI-powered card generator.",
};

export default function ChristmasPage() {
    const cards = getDynamicCards("christmas");

    return (
        <div className="space-y-8">
            <div className="flex flex-col items-center justify-center text-center gap-2">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-holiday-red">Christmas Cards</h1>
                    <p className="text-muted-foreground text-sm uppercase tracking-wide">Select a design to customize</p>
                </div>
                <div className="mt-4 w-full max-w-lg mx-auto">
                    <LandingPageInput />
                </div>
            </div>

            <CardGrid cards={cards} />

            <AdSlot placement="bottom" />
        </div>
    );
}
