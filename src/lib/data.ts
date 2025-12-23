export interface CardData {
    id: string;
    title: string;
    category: "christmas" | "new-year";
    wishText: string;
    imageUrl: string; // Placeholder for now
}

export const cards: CardData[] = [
    // Christmas Cards
    // Christmas Cards
    {
        id: "c1",
        title: "Winter Whispers",
        category: "christmas",
        wishText: "Wishing you the quiet peace of a snowy night and the warmth of home.",
        imageUrl: "/images/christmas/1.jpg",
    },
    {
        id: "c2",
        title: "Crimson Joy",
        category: "christmas",
        wishText: "May your holidays be as bright and cheerful as a fresh bloomed poinsettia.",
        imageUrl: "/images/christmas/2.jpg",
    },
    {
        id: "c3",
        title: "Golden Hearth",
        category: "christmas",
        wishText: "Sending you the cozy warmth of a crackling fire and family love.",
        imageUrl: "/images/christmas/3.jpg",
    },
    {
        id: "c4",
        title: "Starlight Miracle",
        category: "christmas",
        wishText: "May the magic of Christmas light up your world with wonder.",
        imageUrl: "/images/christmas/4.jpg",
    },
    {
        id: "c5",
        title: "Peaceful Dove",
        category: "christmas",
        wishText: "Peace on Earth, and joy to your heart this beautiful season.",
        imageUrl: "/images/christmas/5.jpg",
    },
    {
        id: "c6",
        title: "Frost & Velvet",
        category: "christmas",
        wishText: "Wrapping you in elegant wishes for a luxurious holiday season.",
        imageUrl: "/images/christmas/6.jpg",
    },
    {
        id: "c7",
        title: "Candy Cane Lane",
        category: "christmas",
        wishText: "Have a sweet and swirling Christmas full of sugary delights!",
        imageUrl: "/images/christmas/7.jpg",
    },
    {
        id: "c8",
        title: "Midnight Sleigh",
        category: "christmas",
        wishText: "Listen for the bells! Wishing you a magical Christmas Eve.",
        imageUrl: "/images/christmas/8.jpg",
    },
    {
        id: "c9",
        title: "Evergreen Promise",
        category: "christmas",
        wishText: "Like the evergreen, may your joy last through every season.",
        imageUrl: "/images/christmas/9.jpg",
    },
    {
        id: "c10",
        title: "Gingerbread Hugs",
        category: "christmas",
        wishText: "Sending you the warmest of hugs and the sweetest of seasons.",
        imageUrl: "/images/christmas/10.jpg",
    },
    {
        id: "c11",
        title: "Snowflake Waltz",
        category: "christmas",
        wishText: "May each day of your holiday be unique and beautiful as a snowflake.",
        imageUrl: "/images/christmas/11.jpg",
    },
    {
        id: "c12",
        title: "Vintage Carol",
        category: "christmas",
        wishText: "Old fashioned joy for a timeless celebration of love.",
        imageUrl: "/images/christmas/12.jpg",
    },
    {
        id: "c13",
        title: "Reindeer Games",
        category: "christmas",
        wishText: "Dash away into a holiday filled with fun, laughter, and cheer!",
        imageUrl: "/images/christmas/13.jpg",
    },
    {
        id: "c14",
        title: "Angel's Glow",
        category: "christmas",
        wishText: "Watching over you with love and light this Christmas day.",
        imageUrl: "/images/christmas/14.jpg",
    },

    // New Year Cards
    {
        id: "n1",
        title: "Fireworks Skyline",
        category: "new-year",
        wishText: "Happy New Year! May the next 365 days be bold, bright, and kind.",
        imageUrl: "/images/new-year/1.jpg",
    },
    {
        id: "n2",
        title: "Champagne & Confetti",
        category: "new-year",
        wishText: "Cheers to new beginnings and milestones worth celebrating.",
        imageUrl: "/images/new-year/2.jpg",
    },
    {
        id: "n3",
        title: "Countdown Clock",
        category: "new-year",
        wishText: "From 10 to 1, here’s to 0 regrets and 100% momentum.",
        imageUrl: "/images/new-year/3.jpg",
    },
    {
        id: "n4",
        title: "Minimal Gradient Hope",
        category: "new-year",
        wishText: "New year, new chances. Wishing you clarity, courage, and peace.",
        imageUrl: "/images/new-year/4.jpg",
    },
    {
        id: "n5",
        title: "City Lights Motion",
        category: "new-year",
        wishText: "Wishing you progress, good health, and joyful wins all year.",
        imageUrl: "/images/new-year/5.jpg",
    },
    {
        id: "n6",
        title: "Golden Sparkler",
        category: "new-year",
        wishText: "Shine bright this year! Sending love and light your way.",
        imageUrl: "/images/new-year/6.jpg",
    },
    {
        id: "n7",
        title: "Midnight Blue & Gold",
        category: "new-year",
        wishText: "May your year be as elegant and promising as this starry night.",
        imageUrl: "/images/new-year/7.jpg",
    },
    {
        id: "n8",
        title: "Neon Party Vibes",
        category: "new-year",
        wishText: "Turn up the joy! Let’s make this year unforgettable.",
        imageUrl: "/images/new-year/8.jpg",
    },
    {
        id: "n9",
        title: "Serene Sunrise",
        category: "new-year",
        wishText: "A new dawn, a new day, a new year. Embrace the possibilities.",
        imageUrl: "/images/new-year/9.jpg",
    },
    {
        id: "n10",
        title: "Abstract Art Deco",
        category: "new-year",
        wishText: "Wishing you a year strictly in style and full of success.",
        imageUrl: "/images/new-year/10.jpg",
    },
    {
        id: "n11",
        title: "Retro Typographic",
        category: "new-year",
        wishText: "Groovy new year vibes! Peace, love, and prosperity.",
        imageUrl: "/images/new-year/11.jpg",
    },
    {
        id: "n12",
        title: "Floral Fresh Start",
        category: "new-year",
        wishText: "Bloom where you are planted. Happy New Year!",
        imageUrl: "/images/new-year/12.jpg",
    },
];

export function getCardsByCategory(category: "christmas" | "new-year") {
    return cards.filter((card) => card.category === category);
}

export function getCardById(id: string) {
    return cards.find((card) => card.id === id);
}
