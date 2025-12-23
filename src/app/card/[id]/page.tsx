import { getCard } from "@/lib/server/cardUtils";
import { CardEditor } from "@/components/features/CardEditor";
import { notFound } from "next/navigation";

// Generate static params for all known cards to avoid 404s on static export if needed, 
// though we are using dynamic rendering here.
// export async function generateStaticParams() {
//     return cards.map((card) => ({
//         id: card.id,
//     }));
// }

export default async function CardPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const card = getCard(id);

    if (!card) {
        notFound();
    }

    return (
        <div className="max-w-6xl mx-auto">
            <CardEditor card={card} />
        </div>
    );
}
