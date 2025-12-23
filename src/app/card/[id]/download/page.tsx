import { getCard } from "@/lib/server/cardUtils";
import { DownloadContent } from "@/components/features/DownloadContent";
import { notFound } from "next/navigation";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Download Card - Holiday Wishes",
    description: "Download your customized holiday card.",
};

export default async function DownloadPage({ params, searchParams }: { params: Promise<{ id: string }>, searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
    const { id } = await params;
    const resolvedSearchParams = await searchParams; // Await searchParams

    let card = getCard(id);

    // Handle "Custom" / Generated Card Case
    if (!card && id === 'custom') {
        const imageUrl = resolvedSearchParams.imageUrl as string || "";
        card = {
            id: 'custom',
            title: 'Custom Creation',
            category: 'christmas', // Default, doesn't matter much for download
            wishText: "Season's Greetings", // Default
            imageUrl: imageUrl
        };
    }

    if (!card) {
        notFound();
    }

    return <DownloadContent card={card} />;
}
