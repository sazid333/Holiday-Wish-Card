"use client";

import { useAuth } from "@/context/AuthContext";
import { CardTile } from "@/components/features/CardTile";
import { AdSlot } from "@/components/features/AdSlot";
import { CardData } from "@/lib/data";

interface CardGridProps {
    cards: CardData[];
}

export function CardGrid({ cards }: CardGridProps) {
    const { userProfile } = useAuth();
    const premium = userProfile?.isSubscribed ?? false;

    const items = [];
    let adCount = 0;

    for (let i = 0; i < cards.length; i++) {
        items.push(
            <CardTile key={cards[i].id} {...cards[i]} />
        );

        // Only insert ads if NOT premium
        if (!premium && (i + 1) % 4 === 0) {
            adCount++;
            items.push(
                <div key={`ad-${adCount}`} className="h-full w-full min-h-[300px]">
                    <AdSlot placement="in-feed" className="h-full w-full" />
                </div>
            );
        }
    }

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
            {items}
        </div>
    );
}
