import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Edit3 } from "lucide-react";

interface CardTileProps {
    id: string;
    title: string;
    imageUrl: string;
    wishText: string;
}

export function CardTile({ id, title, imageUrl, wishText }: CardTileProps) {
    return (
        <Card className="glass-card overflow-hidden group h-full flex flex-col border-0">
            <Link href={`/card/${id}/download`} className="flex-grow flex flex-col cursor-pointer">
                <div className="relative aspect-[5/7] w-full overflow-hidden bg-muted/20">
                    {imageUrl ? (
                        <Image
                            src={imageUrl}
                            alt={title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="(max-width: 768px) 50vw, 33vw"
                        />
                    ) : (
                        <div className="absolute inset-0 bg-slate-800/50 flex items-center justify-center">
                            <span className="text-xs text-muted-foreground">No Image</span>
                        </div>
                    )}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />

                    {/* Hover Overlay Hint */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="bg-black/60 px-4 py-2 rounded-full text-white text-sm font-medium backdrop-blur-sm transform translate-y-4 group-hover:translate-y-0 transition-transform">
                            Quick Download
                        </div>
                    </div>
                </div>
                <CardContent className="p-4 flex-grow">
                    <h3 className="font-serif font-bold text-lg mb-2 text-foreground group-hover:text-holiday-gold transition-colors">{title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-3 italic">
                        "{wishText}"
                    </p>
                </CardContent>
            </Link>
            <CardFooter className="p-4 pt-0">
                <Button asChild className="w-full bg-white/10 hover:bg-white/20 text-foreground border border-white/10 backdrop-blur-sm z-10" variant="secondary">
                    <Link href={`/card/${id}`}>
                        <Edit3 className="mr-2 h-4 w-4" />
                        Customize
                    </Link>
                </Button>
            </CardFooter>
        </Card>
    );
}
