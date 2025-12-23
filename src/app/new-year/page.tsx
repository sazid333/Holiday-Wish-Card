import { getDynamicCards } from "@/lib/server/cardUtils";
import { CardGrid } from "@/components/features/CardGrid";
import { AdSlot } from "@/components/features/AdSlot";
import { LandingPageInput } from "@/components/features/LandingPageInput";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "New Year Cards - Holiday Wishes",
    description: "Celebrate the New Year with custom AI-generated greeting cards.",
};

export default function NewYearPage() {
    const cards = getDynamicCards("new-year");

    return (
        <div className="space-y-8">
            <div className="flex flex-col items-center justify-center text-center gap-2">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-holiday-gold">New Year Cards</h1>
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
