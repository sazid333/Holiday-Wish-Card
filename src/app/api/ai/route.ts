import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { prompt, aiKey } = body;

        // 1. Check Frontend Access Control (Mock Key from CardControls)
        if (aiKey !== 'geminixyz') {
            return NextResponse.json({ error: 'Unauthorized Client' }, { status: 401 });
        }

        // 2. Setup Gemini AI with Real Server-Side Key
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            console.error("Missing GEMINI_API_KEY in server environment");
            return NextResponse.json({ error: 'Server Misconfiguration' }, { status: 500 });
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        // Updated to gemini-1.5-flash as gemini-pro is deprecated/unavailable
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        // 3. Craft Prompt for 5x7 Card
        const systemInstruction = `You are a professional greeting card writer. Write a short, warm, and magical holiday wish (2-3 sentences max) based on the user's topic. It must fit perfectly on a 5x7 inch card. No markdown, just the text. Topic: `;

        console.log("Generating for prompt:", prompt);
        const result = await model.generateContent(systemInstruction + prompt);
        const response = await result.response;
        const text = response.text();
        console.log("AI Result:", text);

        return NextResponse.json({ success: true, result: text });

    } catch (error: any) {
        console.error("AI Generation Error:", error);

        // Graceful Fallback for Demo/Testing if API fails
        // This ensures the user still sees a result on their card
        const fallbackWishes = [
            "Wishing you a season filled with warmth, comfort, and good cheer!",
            "May your holidays be merry and bright!",
            "Peace, love, and joy to you and yours this season.",
            "Here's to a fresh start and a wonderful New Year!"
        ];
        const randomWish = fallbackWishes[Math.floor(Math.random() * fallbackWishes.length)];

        // Return success with fallback (but include warning in console/details)
        return NextResponse.json({
            success: true,
            result: randomWish,
            wasFallback: true,
            errorDetails: error.message
        });
    }
}
