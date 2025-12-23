import fs from 'fs';
import path from 'path';
import { CardData, cards as staticCards } from '@/lib/data';

// Helper to get all card images from a directory
export function getDynamicCards(category: 'christmas' | 'new-year'): CardData[] {
    const imagesDir = path.join(process.cwd(), 'public', 'images', category);

    // Get defined static cards for this category
    const categoryStaticCards = staticCards.filter(c => c.category === category);

    // Get files if directory exists
    let imageFiles: string[] = [];
    if (fs.existsSync(imagesDir)) {
        imageFiles = fs.readdirSync(imagesDir).filter(file =>
            /\.(jpg|jpeg|png|webp)$/i.test(file)
        );
    }

    // Sort files numerically for better ordering of extras
    imageFiles.sort((a, b) => {
        const numA = parseInt(a);
        const numB = parseInt(b);
        if (!isNaN(numA) && !isNaN(numB)) return numA - numB;
        return a.localeCompare(b);
    });

    // Process Static Cards: Fill them with available images sequentially
    const processedStaticCards = categoryStaticCards.map((card, index) => {
        if (index < imageFiles.length) {
            // Assign the i-th file to the i-th named card
            return { ...card, imageUrl: `/images/${category}/${imageFiles[index]}` };
        } else {
            // No dynamic image available for this slot yet, keep original
            return card;
        }
    });

    // Process Extra Dynamic Files: If there are more files than named slots
    const dynamicCards: CardData[] = [];

    // Sort files numerically is already done

    // Start creating dynamic cards from where we left off
    for (let i = categoryStaticCards.length; i < imageFiles.length; i++) {
        const file = imageFiles[i];
        const imageUrl = `/images/${category}/${file}`;

        const id = `${category.substring(0, 1)}-dyn-${Date.now()}-${i}`;

        // Try to generate a nice title
        const nameWithoutExt = file.replace(/\.[^/.]+$/, "");
        const isNumeric = !isNaN(parseInt(nameWithoutExt));

        const title = isNumeric
            ? `${category === 'christmas' ? 'Christmas' : 'New Year'} Card ${nameWithoutExt}`
            : nameWithoutExt.replace(/-/g, ' ').replace(/(^\w|\s\w)/g, m => m.toUpperCase());

        dynamicCards.push({
            id,
            title,
            category,
            wishText: category === 'christmas'
                ? "Wishing you peace, love, and joy this holiday season."
                : "Wishing you a happy, healthy, and prosperous New Year!",
            imageUrl
        });
    }

    return [...processedStaticCards, ...dynamicCards];
}

export function getCard(id: string): CardData | undefined {
    // Determine category if possible to optimize search
    let category: 'christmas' | 'new-year' | undefined;

    // Check ID conventions
    if (id.startsWith('c')) category = 'christmas';
    else if (id.startsWith('n')) category = 'new-year';

    // If category is known, search within the fully processed dynamic list for that category
    // This ensures we get the version of the card with the correct mapped image
    if (category) {
        const dynamicCards = getDynamicCards(category);
        const found = dynamicCards.find(c => c.id === id);
        if (found) return found;
    }

    // Fallback: If no category inferred or not found in inferred category (edge case),
    // search EVERYTHING.
    const all = [...getDynamicCards('christmas'), ...getDynamicCards('new-year')];
    return all.find(c => c.id === id);
}
