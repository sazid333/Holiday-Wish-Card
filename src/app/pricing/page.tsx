"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Check } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function PricingPage() {
    const { user } = useAuth();
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    const handleUpgrade = async () => {
        if (!user) {
            router.push("/login?redirect=/pricing");
            return;
        }

        setIsLoading(true);
        try {
            const res = await fetch("/api/create-checkout-session", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    priceId: "price_HOLDER", // You will replace this with your Stripe Price ID
                    userId: user.uid
                })
            });
            const data = await res.json();

            if (data.url) {
                window.location.href = data.url;
            } else {
                console.error("No checkout URL returned");
            }
        } catch (error) {
            console.error("Checkout error:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-12 py-8">
            <div className="text-center space-y-4">
                <h1 className="text-4xl font-serif font-bold text-holiday-midnight">Simple, Seasonal Pricing</h1>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                    Choose the perfect plan for your holiday greetings. Unlock premium designs and AI features.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {/* Free Tier */}
                <Card className="flex flex-col">
                    <CardHeader>
                        <CardTitle>Free</CardTitle>
                        <CardDescription>For casual senders</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow space-y-4">
                        <div className="text-3xl font-bold">$0</div>
                        <ul className="space-y-2 text-sm">
                            <li className="flex items-center"><Check className="w-4 h-4 mr-2 text-green-500" /> 1 Christmas Card</li>
                            <li className="flex items-center"><Check className="w-4 h-4 mr-2 text-green-500" /> 1 New Year Card</li>
                            <li className="flex items-center"><Check className="w-4 h-4 mr-2 text-green-500" /> Standard Customization</li>
                            <li className="flex items-center text-muted-foreground"><span className="w-4 h-4 mr-2" /> Ad-supported downloads</li>
                        </ul>
                    </CardContent>
                    <CardFooter>
                        <Button variant="outline" className="w-full">Current Plan</Button>
                    </CardFooter>
                </Card>

                {/* Premium Tier */}
                <Card className="flex flex-col border-holiday-gold shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-holiday-gold to-yellow-400" />
                    <CardHeader>
                        <CardTitle className="text-holiday-midnight">Premium</CardTitle>
                        <CardDescription>Best value for the season</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow space-y-4">
                        <div className="text-3xl font-bold">$4.99 <span className="text-sm font-normal text-muted-foreground">/ season</span></div>
                        <ul className="space-y-2 text-sm">
                            <li className="flex items-center"><Check className="w-4 h-4 mr-2 text-holiday-gold" /> Unlock ALL Cards</li>
                            <li className="flex items-center"><Check className="w-4 h-4 mr-2 text-holiday-gold" /> AI Prompt Generation</li>
                            <li className="flex items-center"><Check className="w-4 h-4 mr-2 text-holiday-gold" /> Instant, Ad-free Downloads</li>
                            <li className="flex items-center"><Check className="w-4 h-4 mr-2 text-holiday-gold" /> Priority Support</li>
                        </ul>
                    </CardContent>
                    <CardFooter>
                        <Button
                            variant="premium"
                            className="w-full"
                            onClick={handleUpgrade}
                            disabled={isLoading}
                        >
                            {isLoading ? "Processing..." : "Upgrade Now"}
                        </Button>
                    </CardFooter>
                </Card>

                {/* Business Tier */}
                <Card className="flex flex-col">
                    <CardHeader>
                        <CardTitle>Business</CardTitle>
                        <CardDescription>For teams and companies</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow space-y-4">
                        <div className="text-3xl font-bold">$99 <span className="text-sm font-normal text-muted-foreground">/ season</span></div>
                        <ul className="space-y-2 text-sm">
                            <li className="flex items-center"><Check className="w-4 h-4 mr-2 text-blue-500" /> Everything in Premium</li>
                            <li className="flex items-center"><Check className="w-4 h-4 mr-2 text-blue-500" /> Bulk Downloads</li>
                            <li className="flex items-center"><Check className="w-4 h-4 mr-2 text-blue-500" /> Logo Upload & Placement</li>
                            <li className="flex items-center"><Check className="w-4 h-4 mr-2 text-blue-500" /> Commercial License</li>
                        </ul>
                    </CardContent>
                    <CardFooter>
                        <Button variant="outline" className="w-full">Contact Sales</Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}
