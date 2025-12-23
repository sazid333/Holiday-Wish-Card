import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { prompt } = body;

        if (!prompt) {
            return NextResponse.json({ error: "No prompt provided" }, { status: 400 });
        }

        // Optimize prompt for greeting card (5x7 aspect ratio context)
        // We append styles to ensure high quality suitable for a card background
        const enhancedPrompt = `${prompt}, festive greeting card background, high quality, 8k, elegant, artistic, portrait orientation`;

        // Pollinations.ai URL structure: https://pollinations.ai/p/[prompt]?width=[w]&height=[h]
        // 5x7 Aspect Ratio -> Optimized for print/high-res. 1080x1512 is standard decent quality.
        const width = 1080;
        const height = 1512;
        const encodedPrompt = encodeURIComponent(enhancedPrompt);
        // Use the direct image API which returns binary data, not the frontend landing page
        // Added model=flux for high quality and nologo=true for no watermark
        const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&seed=${Math.floor(Math.random() * 100000)}&nologo=true&model=flux`;

        // Since Pollinations creates the image on the fly via URL, we can essentially "return" this URL.
        // However, to ensure it's actually constructible/valid, we can just return it.
        // The frontend will render it. If it takes time to load, the browser handles that.
        // To be safe, we could technically ping it, but for speed, returning the URL is best.

        // WRAP IN PROXY to avoid CORS issues in canvas
        // Note: We need the full URL for the proxy to work if running server-side, 
        // but relative URL works fine for client-side fetch, however the image URL in the CreatePage 
        // is used as an <img src> so it needs to point to our API.

        // Construct the proxy URL. Since we don't easily know the host here without headers, 
        // we can return a relative path if the frontend handles it, OR better:
        // just return the proxy path. The browser will resolve it against the current origin.

        const proxyUrl = `/api/proxy-image?url=${encodeURIComponent(imageUrl)}`;

        return NextResponse.json({
            success: true,
            imageUrl: proxyUrl
        });

    } catch (error: any) {
        console.error("Image Generation Error:", error);
        return NextResponse.json({ error: "Generation failed" }, { status: 500 });
    }
}
