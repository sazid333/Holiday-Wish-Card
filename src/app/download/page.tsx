"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AdSlot } from "@/components/features/AdSlot";
import { Loader2, Download } from "lucide-react";
import Link from "next/link";

export default function DownloadPage() {
    const [timeLeft, setTimeLeft] = useState(3);
    const [downloadStarted, setDownloadStarted] = useState(false);

    useEffect(() => {
        if (timeLeft > 0) {
            const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
            return () => clearTimeout(timer);
        } else {
            setDownloadStarted(true);
            // Trigger actual download logic here
            console.log("Download started");
        }
    }, [timeLeft]);

    return (
        <div className="max-w-2xl mx-auto space-y-8 text-center">
            <AdSlot placement="top" />

            <Card className="glass-panel border-holiday-gold/20">
                <CardContent className="p-12 space-y-6">
                    {!downloadStarted ? (
                        <>
                            <Loader2 className="w-12 h-12 text-holiday-gold animate-spin mx-auto" />
                            <h1 className="text-2xl font-bold">Preparing your card...</h1>
                            <p className="text-muted-foreground">
                                Your download will start in <span className="font-bold text-foreground">{timeLeft}</span> seconds.
                            </p>
                        </>
                    ) : (
                        <>
                            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                                <Download className="w-6 h-6" />
                            </div>
                            <h1 className="text-2xl font-bold">Download Started!</h1>
                            <p className="text-muted-foreground">
                                If it didn't start automatically, <a href="#" className="underline text-primary">click here</a>.
                            </p>
                        </>
                    )}

                    <div className="pt-8 border-t">
                        <h3 className="font-serif font-bold text-lg mb-2">Tired of waiting?</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                            Upgrade to Premium for instant, ad-free downloads and AI customization.
                        </p>
                        <Button variant="premium" asChild>
                            <Link href="/pricing">Go Premium for $4.99</Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
