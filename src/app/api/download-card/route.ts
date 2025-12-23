
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        let imageData = '';
        let filename = '';

        const contentType = req.headers.get("content-type") || "";

        if (contentType.includes("application/json")) {
            const body = await req.json();
            imageData = body.imageData;
            filename = body.filename;
        } else if (contentType.includes("multipart/form-data") || contentType.includes("application/x-www-form-urlencoded")) {
            const formData = await req.formData();
            imageData = formData.get("imageData") as string;
            filename = formData.get("filename") as string;
        }

        if (!imageData || !imageData.startsWith('data:image/')) {
            return NextResponse.json({ error: "Invalid image data" }, { status: 400 });
        }

        // Strip the data:image/jpeg;base64, prefix
        const base64Data = imageData.split(';base64,').pop();
        if (!base64Data) {
            return NextResponse.json({ error: "Invalid base64 encoding" }, { status: 400 });
        }

        const buffer = Buffer.from(base64Data, 'base64');
        const safeFilename = filename?.replace(/[^a-zA-Z0-9.-]/g, '_') || `holiday-card-${Date.now()}.jpg`;

        // Return a response with the correct headers to FORCE download
        return new NextResponse(buffer, {
            headers: {
                'Content-Type': 'image/jpeg',
                'Content-Disposition': `attachment; filename="${safeFilename}"`,
                'Content-Length': buffer.length.toString(),
            },
        });

    } catch (error) {
        console.error("Download API Error:", error);
        return NextResponse.json({ error: "Server download failed" }, { status: 500 });
    }
}
