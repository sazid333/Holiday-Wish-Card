import { NextRequest, NextResponse } from "next/server";
// import Stripe from "stripe";

// Initialize Stripe (Uncomment when you add keys)
// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
//     apiVersion: '2023-10-16',
// });

export async function POST(req: NextRequest) {
    try {
        const { priceId, userId } = await req.json();

        // MOCK RESPONSE for now
        // When you add keys, uncomment the Stripe code below
        const mockSessionId = "cs_test_mock_" + Date.now();
        console.log(`[MOCK] Creating checkout session for user ${userId} and price ${priceId}`);

        /* 
        // REAL STRIPE IMPLEMENTATION:
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
                {
                    price: priceId, // e.g. 'price_123...' from Stripe Dashboard
                    quantity: 1,
                },
            ],
            mode: 'subscription', // or 'payment' for one-time
            success_url: `${req.headers.get('origin')}/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${req.headers.get('origin')}/pricing`,
            metadata: {
                userId: userId
            }
        });
        return NextResponse.json({ sessionId: session.id });
        */

        return NextResponse.json({
            sessionId: mockSessionId,
            url: "/success?mock=true" // Redirects to success page directly for now
        });

    } catch (error) {
        console.error("Stripe Checkout Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
