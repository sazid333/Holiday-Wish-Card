import { create } from 'zustand';

interface TextElement {
    text: string;
    x: number;
    y: number;
    color: string;
    opacity: number;
    textSize: number;
    fontFamily: string;
}

interface CardState {
    to: TextElement;
    from: TextElement;
    message: TextElement;
    activeElement: 'to' | 'from' | 'message' | 'canvas';
    backgroundColor: string;
}

interface AppState {
    userTier: 'free' | 'premium' | 'business';
    setUserTier: (tier: 'free' | 'premium' | 'business') => void;
    isPremium: () => boolean;
    cardState: CardState;
    setCardState: (state: Partial<CardState>) => void;
    updateElement: (element: 'to' | 'from' | 'message', updates: Partial<TextElement>) => void;
}

const defaultElement: TextElement = {
    text: "",
    x: 0,
    y: 0,
    color: "#1a1a1a",
    opacity: 100,
    textSize: 32, // Default px size
    fontFamily: 'playfair'
};

export const useStore = create<AppState>((set, get) => ({
    userTier: 'free', // Default to free
    setUserTier: (tier) => set({ userTier: tier }),
    isPremium: () => {
        const tier = get().userTier;
        return tier === 'premium' || tier === 'business';
    },

    // Card State
    cardState: {
        to: { ...defaultElement, x: -120, y: -200, text: "" },
        from: { ...defaultElement, x: -120, y: 200, text: "" },
        message: { ...defaultElement, text: "", x: 0, y: 0, fontFamily: 'greatvibes' },
        activeElement: 'message',
        backgroundColor: '#ffffff',
    },
    setCardState: (newState) => set((state) => ({ cardState: { ...state.cardState, ...newState } })),
    updateElement: (element, updates) => set((state) => ({
        cardState: {
            ...state.cardState,
            [element]: { ...state.cardState[element], ...updates }
        }
    })),
}));
