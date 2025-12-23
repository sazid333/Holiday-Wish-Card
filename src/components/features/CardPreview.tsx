"use client";

import { useEffect, useRef } from "react";
import { Move } from "lucide-react";
import Image from "next/image";

interface TextElementState {
    text: string;
    x: number;
    y: number;
    color: string;
    opacity: number;
    textSize: number;
    fontFamily: string;
}

interface CardPreviewProps {
    cardRef: React.RefObject<HTMLDivElement | null>;
    toState: TextElementState;
    fromState: TextElementState;
    messageState: TextElementState;
    activeElement: 'to' | 'from' | 'message' | 'canvas';
    backgroundColor?: string;
    onSelectElement: (el: 'to' | 'from' | 'message' | 'canvas') => void;
    onDragStart: (e: React.MouseEvent, el: 'to' | 'from' | 'message') => void;
    onMouseMove: (e: React.MouseEvent) => void;
    onMouseUp: () => void;
    isInteractable?: boolean;
    imageUrl?: string;
}

export function CardPreview({
    cardRef,
    toState,
    fromState,
    messageState,
    activeElement,
    backgroundColor = '#ffffff', // Default to white
    onSelectElement,
    onDragStart,
    onMouseMove,
    onMouseUp,
    isInteractable = false,
    imageUrl,
    isDownloading = false
}: CardPreviewProps & { isDownloading?: boolean }) { // Added isDownloading prop
    console.log("CardPreview imageUrl:", imageUrl);
    // sizeClasses removed in favor of direct px values

    const renderElement = (type: 'to' | 'from' | 'message', state: TextElementState) => {
        if (!state.text) {
            return null;
        }

        const isActive = activeElement === type && isInteractable;

        return (
            <div
                className={`absolute inset-0 flex items-center justify-center ${isInteractable ? 'cursor-move' : ''} pointer-events-none`}
            >
                <div
                    style={{
                        transform: `translate(${state.x}px, ${state.y}px)`,
                        color: state.color,
                        opacity: state.opacity / 100,
                        maxWidth: '80%',
                        fontSize: `${state.textSize}px`,
                        lineHeight: 1.2,
                        fontFamily:
                            state.fontFamily === 'playfair' ? 'var(--font-playfair)' :
                                state.fontFamily === 'roboto' ? 'var(--font-roboto)' :
                                    state.fontFamily === 'greatvibes' ? 'var(--font-great-vibes)' :
                                        state.fontFamily === 'dancing' ? 'var(--font-dancing)' :
                                            state.fontFamily === 'montserrat' ? 'var(--font-montserrat)' :
                                                state.fontFamily === 'pacifico' ? 'var(--font-pacifico)' :
                                                    state.fontFamily === 'amatic' ? 'var(--font-amatic)' :
                                                        state.fontFamily === 'cinzel' ? 'var(--font-cinzel)' :
                                                            state.fontFamily === 'satisfy' ? 'var(--font-satisfy)' :
                                                                state.fontFamily === 'quicksand' ? 'var(--font-quicksand)' :
                                                                    'var(--font-playfair)' // Default
                    }}
                    className={`pointer-events-auto transition-all ${isActive ? 'rounded-lg p-2 bg-black/5 decoration-dashed' : 'p-2'}`}
                    onMouseDown={(e) => {
                        if (isInteractable) {
                            e.stopPropagation();
                            onSelectElement(type);
                            onDragStart(e, type);
                        }
                    }}
                    onTouchStart={(e) => {
                        if (isInteractable) {
                            e.stopPropagation();
                            onSelectElement(type);
                            // Pass the first touch point as a mouse-like event object
                            const touch = e.touches[0];
                            const mockEvent = {
                                clientX: touch.clientX,
                                clientY: touch.clientY,
                                preventDefault: () => e.preventDefault(),
                                stopPropagation: () => e.stopPropagation(),
                            } as unknown as React.MouseEvent;
                            onDragStart(mockEvent, type);
                        }
                    }}
                >
                    <h3 className={`font-serif font-bold leading-tight text-center drop-shadow-sm ${!state.text && isInteractable ? 'opacity-50 italic dashed border border-white/30 p-2 min-w-[100px] min-h-[30px]' : ''}`}>
                        {state.text ? (
                            type === 'to' ? `To: ${state.text}` :
                                type === 'from' ? `From: ${state.text}` :
                                    state.text
                        ) : null}
                    </h3>
                </div>
            </div>
        );
    };

    return (
        <div className="select-none">
            <div className="sticky top-24">
                <h2 className="text-xl font-bold mb-4">Preview</h2>
                <div
                    ref={cardRef}
                    // Conditionally apply rounding and shadow
                    className={`aspect-[5/7] w-full max-w-md mx-auto relative overflow-hidden bg-white ${isDownloading ? '' : 'rounded-xl shadow-2xl'}`}
                    onMouseMove={onMouseMove}
                    onMouseUp={onMouseUp}
                    onMouseLeave={onMouseUp}
                    onTouchMove={(e) => {
                        const touch = e.touches[0];
                        const mockEvent = {
                            clientX: touch.clientX,
                            clientY: touch.clientY,
                            preventDefault: () => { },
                            stopPropagation: () => { },
                        } as unknown as React.MouseEvent;
                        onMouseMove(mockEvent);
                    }}
                    onTouchEnd={onMouseUp}
                    onMouseDown={(e) => {
                        // Deselect or handle background clicks if needed
                        if (isInteractable) {
                            // maybe changing color of background?
                        }
                    }}
                >
                    {/* Background Image */}
                    <div className="absolute inset-0 z-0">
                        {imageUrl ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                                src={imageUrl}
                                alt="Card Background"
                                className="w-full h-full object-cover"
                                crossOrigin="anonymous"
                            />
                        ) : (
                            <div
                                className="w-full h-full"
                                style={{ backgroundColor }}
                            />
                        )}
                    </div>

                    <div className="absolute inset-0 z-10">
                        {renderElement('message', messageState)}
                        {renderElement('to', toState)}
                        {renderElement('from', fromState)}
                    </div>
                </div>
                {isInteractable && (
                    <p className="text-xs text-center text-muted-foreground mt-4">
                        <Move className="inline h-3 w-3 mr-1" />
                        Click to select & drag text to reposition
                    </p>
                )}
            </div>
        </div>
    );
}
