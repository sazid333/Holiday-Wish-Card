"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Download, Share2 } from "lucide-react";
import { CardData } from "@/lib/data";
import { useRouter } from "next/navigation";
import { useStore } from "@/store/useStore";
// ... imports
import { CardPreview } from "./CardPreview";
import { CardControls } from "./CardControls";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, X } from "lucide-react";

interface CardEditorProps {
    card: CardData;
}

export function CardEditor({ card }: CardEditorProps) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { cardState, setCardState, updateElement } = useStore();
    const cardRef = useRef<HTMLDivElement>(null);

    // Status State
    const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    // Check URL params for status (one-time on mount)
    useEffect(() => {
        const status = searchParams.get('status');
        if (status === 'success') {
            setStatusMessage({ type: 'success', text: "Your card is ready! You can edit or download it." });
            // Auto-clear success message after 5s
            setTimeout(() => setStatusMessage(null), 5000);
        } else if (status === 'error') {
            setStatusMessage({ type: 'error', text: "We couldn't generate that image. Please design it yourself below using our canvas tools." });
            // Switch to canvas tab so they can pick a background
            setCardState({ activeElement: 'canvas' });
        }
    }, [searchParams, setCardState]);

    // Initialize state from card data if needed (one-time)
    useEffect(() => {
        // Only set default if text is empty (prevent overwriting if navigating back)
        // COMMENTED OUT TO PREVENT RACE CONDITION WITH AI AUTO-GENERATION
        /* if (!cardState.message.text) {
            updateElement('message', {
                text: "", // Start empty so user can type their own message
                color: "#FFFFFF",
                x: 0,
                y: 0,
                textSize: 32,
                opacity: 100
            });
        } */
    }, [card, cardState.message.text, updateElement]);

    // Drag Handlers
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    const [dragType, setDragType] = useState<'to' | 'from' | 'message'>('message');

    const handleMouseDown = (e: React.MouseEvent, el: 'to' | 'from' | 'message') => {
        setIsDragging(true);
        setDragType(el);
        const currentPos = cardState[el];
        setDragStart({
            x: e.clientX - currentPos.x,
            y: e.clientY - currentPos.y
        });
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (isDragging) {
            updateElement(dragType, {
                x: e.clientX - dragStart.x,
                y: e.clientY - dragStart.y
            });
        }
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    const handleProceedToDownload = () => {
        // Pass imageUrl param so download page can reconstruct custom card state
        const params = new URLSearchParams();
        if (card.imageUrl) params.set('imageUrl', card.imageUrl);

        router.push(`/card/${card.id}/download?${params.toString()}`);
    };

    // Helper for background update
    const updateBackground = (color: string) => {
        setCardState({ backgroundColor: color });
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative">
            {/* Status Banner */}
            {statusMessage && (
                <div className={`col-span-1 lg:col-span-2 rounded-lg p-4 flex items-center justify-between mb-4 animate-in slide-in-from-top-2 ${statusMessage.type === 'success' ? 'bg-green-500/20 text-green-200 border border-green-500/30' : 'bg-red-500/20 text-red-200 border border-red-500/30'
                    }`}>
                    <div className="flex items-center gap-3">
                        {statusMessage.type === 'success' ? <CheckCircle2 className="h-5 w-5" /> : <AlertCircle className="h-5 w-5" />}
                        <p className="font-medium">{statusMessage.text}</p>
                    </div>
                    <button onClick={() => setStatusMessage(null)} className="hover:bg-white/10 rounded-full p-1 transition-colors">
                        <X className="h-4 w-4" />
                        <span className="sr-only">Dismiss</span>
                    </button>
                </div>
            )}

            {/* Preview Column */}
            <div className="order-2 lg:order-1 flex flex-col gap-6">
                <CardPreview
                    cardRef={cardRef}
                    toState={cardState.to}
                    fromState={cardState.from}
                    messageState={cardState.message}
                    activeElement={cardState.activeElement}
                    backgroundColor={cardState.backgroundColor} // Pass background color
                    onSelectElement={(el) => setCardState({ activeElement: el })}
                    onDragStart={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    isInteractable={true}
                    imageUrl={card.imageUrl}
                />

                <div className="flex gap-4 w-full max-w-md mx-auto">
                    <Button className="flex-1" size="lg" onClick={handleProceedToDownload}>
                        <Download className="mr-2 h-4 w-4" />
                        Download
                    </Button>
                    <Button variant="outline" size="lg">
                        <Share2 className="mr-2 h-4 w-4" />
                        Share
                    </Button>
                </div>
            </div>

            {/* Controls Column */}
            <div className="order-1 lg:order-2 space-y-6">
                <CardControls
                    toName={cardState.to}
                    fromName={cardState.from}
                    wishText={cardState.message}
                    activeElement={cardState.activeElement}
                    backgroundColor={cardState.backgroundColor} // Pass background color
                    onSelectElement={(el) => setCardState({ activeElement: el })}
                    onUpdateElement={updateElement}
                    onUpdateBackground={updateBackground} // Pass update handler
                    placeholder={card.wishText}
                />
            </div>
        </div>
    );
}
