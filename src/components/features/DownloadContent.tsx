"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Download, ArrowLeft, Loader2, CheckCircle, Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import { useStore } from "@/store/useStore";
import Link from "next/link";
import { toJpeg } from "html-to-image";
import { AdSlot } from "@/components/features/AdSlot";
import { CardControls } from "@/components/features/CardControls";
import { CardPreview } from "@/components/features/CardPreview";
import { CardData } from "@/lib/data";
import { canDownload, incrementDownloadCount, getUpsellStatus, toggleLogin, toggleSubscription, isLoggedIn } from "@/lib/client/limitUtils";

interface DownloadContentProps {
    card: CardData;
}

// Internal FileSaver helper for maximum compatibility
const downloadBlob = (blob: Blob, filename: string) => {
    // 1. Force strict MIME type
    const newBlob = new Blob([blob], { type: 'image/png' });

    // 2. Create object URL
    const url = window.URL.createObjectURL(newBlob);

    // 3. Create, click, and cleanup anchor
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.style.display = 'none';
    document.body.appendChild(link);

    link.click();

    setTimeout(() => {
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
    }, 2000);
};

export function DownloadContent({ card }: DownloadContentProps) {
    const router = useRouter();
    const { cardState, setCardState, updateElement } = useStore();
    const cardRef = useRef<HTMLDivElement>(null);
    const [isDownloading, setIsDownloading] = useState(false);
    const [downloadComplete, setDownloadComplete] = useState(false);
    const [isAllowed, setIsAllowed] = useState(true);

    useEffect(() => {
        // Check if user can download
        setIsAllowed(canDownload());
    }, []);

    // Initialize/Update store with card data
    useEffect(() => {
        // If message is empty, it might be a fresh load, so populate defaults or card specific text
        if (!cardState.message.text && card) {
            updateElement('message', {
                text: "", // Start empty so user can type their own message, or use card.wishText? User usually types.
                color: "#1a1a1a",
                textSize: 32,
                opacity: 100
            });
        }
    }, [card, cardState.message.text, updateElement]);

    const handleDownload = async () => {
        if (cardRef.current === null) return;

        // Double check limit before action
        if (!canDownload()) {
            // Check why?
            const upsell = getUpsellStatus();
            if (upsell === 'login_needed') {
                // Mock Login Redirect / Prompt
                if (confirm("Guest limit (2) reached! Login to get one more free download?")) {
                    toggleLogin();
                }
            } else if (upsell === 'upgrade_needed') {
                router.push("/pricing");
            }
            return;
        }

        setIsDownloading(true);
        try {
            // Short delay to ensure styles are applied (e.g. removing shadows)
            await new Promise((resolve) => setTimeout(resolve, 500));

            const node = cardRef.current;
            // Explicitly capture dimensions to prevent clipping
            const width = node.offsetWidth;
            const height = node.offsetHeight;

            // High resolution export (4x) for crisp text - JPG format
            // Use local toJpeg for reliable binary handling
            const dataUrl = await toJpeg(node, {
                quality: 0.95,
                cacheBust: true,
                pixelRatio: 2,
                width: width,
                height: height,
                style: {
                    margin: '0',
                    transform: 'none'
                },
                backgroundColor: '#ffffff'
            });

            // ROBUST MOBILE DOWNLOAD: Submit data to server to force "Content-Disposition" download
            // This bypasses client-side Blob limitation on some mobile browsers

            const filename = `holiday-card-${Date.now()}.jpg`;

            // Create a hidden form to submit the data
            const form = document.createElement("form");
            form.method = "POST";
            form.action = "/api/download-card";
            form.style.display = "none";

            // Add imageData field
            const imageInput = document.createElement("input");
            imageInput.type = "hidden";
            imageInput.name = "imageData"; // We need to handle this in API as formData? OR send as JSON?
            // Form submission sends x-www-form-urlencoded or multipart/form-data.
            // Our API expects JSON.
            // Form can't send JSON easily.
            // Let's change API to handle text/plain or form data?
            // OR use fetch to get the blob AND THEN navigate? No.

            // Let's stick to client side blob BUT if we assume server is better:
            // We'll update API to read `application/json`? No, standard forms send formData.

            // LET'S CHANGE STRATEGY: 
            // 1. Fetch to API with JSON.
            // 2. API saves file to TEMP storage? No stateless.
            // 3. API returns Blob. Client saves Blob.
            // If client saving blob is the issue, API returning blob won't help unless we navigate.

            // OK, simpler robust fix:
            // Just use the `download` library (or similar logic) which handles these edge cases?
            // No, I can't install packages easily.

            // Back to FORM:
            // 1. Update API to accept parsing JSON body.
            // 2. Wait, forms can verify? No.

            // let's do this: 
            // Use fetch to get the blob (which confirms generation works).
            // Then save using a better method?

            // Current user issue: "random word". This means the browser is ignoring the filename.
            // This happens when opening Blob URL directly.

            // Fix:
            // 1. Send JSON to API.
            // 2. API returns base64? No.
            // 3. API returns stream.
            // 4. Client:
            //    const res = await fetch('/api/download-card', { method: 'POST', body: JSON.stringify(...) })
            //    const blob = await res.blob();
            //    const url = window.URL.createObjectURL(blob);
            //    const a = document.createElement('a');
            //    a.href = url;
            //    a.download = filename;
            //    a.click();

            // IF this still fails, then the browser completely ignores 'download' attr.
            // The only way to bypass that is `window.location`.
            // BUT `window.location` to a blob URL is flakey.

            // I will implement the fetch-proxy first as it's cleaner than form hacks, 
            // and often the `Content-Disposition` in the response helps the browser context interpret the Blob correctly 
            // even when created via `createObjectURL` (sometimes).
            // Actually, `createObjectURL` strips headers.

            // OK, I will try the POST-FETCH method first.
            // Sending the data to server validates it, and we might get a cleaner Blob object.

            const res = await fetch('/api/download-card', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    imageData: dataUrl,
                    filename: `holiday-card-${Date.now()}.jpg`
                })
            });

            if (!res.ok) throw new Error("Server download generation failed");

            const blob = await res.blob();

            // Verify blob type
            console.log("Server Blob Type:", blob.type);

            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = `holiday-card-${Date.now()}.jpg`; // Redundant but good
            link.target = "_blank"; // Sometimes helps mobile open in new tab then save
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            setTimeout(() => window.URL.revokeObjectURL(url), 10000);

            incrementDownloadCount();
            setIsAllowed(canDownload());
            setDownloadComplete(true);
        } catch (err) {
            console.error("Download failed:", err);
            alert("Sorry, there was an error downloading your card. Please try again.");
        } finally {
            setIsDownloading(false);
        }
    };

    // Drag Handlers for Download Page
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

    return (
        <div className="container mx-auto px-4 py-8 max-w-6xl">
            <Link href={`/card/${card.id}`} className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Editor
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Preview Section */}
                <div>
                    <div className="sticky top-24 space-y-6">
                        <CardPreview
                            cardRef={cardRef}
                            toState={cardState.to}
                            fromState={cardState.from}
                            messageState={cardState.message}
                            activeElement={cardState.activeElement}
                            onSelectElement={(el) => setCardState({ activeElement: el })}
                            onDragStart={handleMouseDown}
                            onMouseMove={handleMouseMove}
                            onMouseUp={handleMouseUp}
                            isInteractable={!isDownloading}
                            imageUrl={card.imageUrl} // Use prop
                            isDownloading={isDownloading}
                        />

                        <div className="text-center">
                            <h3 className="text-lg font-semibold mb-2">Ready to Download?</h3>
                            <p className="text-muted-foreground text-sm mb-4">
                                Your card is ready in high resolution.
                            </p>

                            <Button
                                size="lg"
                                className="w-full max-w-md bg-gradient-to-r from-holiday-red to-holiday-gold animate-shimmer"
                                onClick={handleDownload}
                                disabled={isDownloading}
                            >
                                {isDownloading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Generating File...
                                    </>
                                ) : downloadComplete ? (
                                    <>
                                        <CheckCircle className="mr-2 h-4 w-4" />
                                        Download Again
                                    </>
                                ) : (
                                    <>
                                        {isAllowed ? (
                                            <>
                                                <Download className="mr-2 h-4 w-4" />
                                                Download Now (JPG)
                                            </>
                                        ) : (
                                            <>
                                                <Lock className="mr-2 h-4 w-4" />
                                                {getUpsellStatus() === 'login_needed' ? "Login for +1 Download" : "Unlock Unlimited Downloads"}
                                            </>
                                        )}
                                    </>
                                )}
                            </Button>

                            {/* Version Indicator */}
                            <p className="text-xs text-center text-muted-foreground/60 mt-2 font-mono">
                                System v2.2 • Mobile Safe PNG
                            </p>
                        </div>

                        <AdSlot placement="sidebar" />
                    </div>
                </div>

                {/* Customization / Final Tweaks Section */}
                <div className="space-y-6">
                    <div>
                        <CardControls
                            toName={cardState.to}
                            fromName={cardState.from}
                            wishText={cardState.message}
                            activeElement={cardState.activeElement}
                            onSelectElement={(el) => setCardState({ activeElement: el })}
                            onUpdateElement={updateElement}
                            onUpdateBackground={(color) => setCardState({ backgroundColor: color })}
                            placeholder={card.wishText} // Use prop
                        />
                    </div>

                    <Card className="bg-holiday-green/5 border-holiday-green/20">
                        <CardContent className="p-6">
                            <h3 className="font-bold text-holiday-green flex items-center gap-2 mb-2">
                                <span className="text-xl">🎄</span> Print Tips
                            </h3>
                            <ul className="list-disc list-inside text-sm text-holiday-green/80 space-y-1">
                                <li>Use heavy cardstock paper for best results.</li>
                                <li>Set printer quality to "High" or "Photo".</li>
                                <li>The image is optimized for 5x7" cards.</li>
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
