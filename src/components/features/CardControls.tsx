import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Wand2, Type, Palette, AlignLeft, User, MessageSquare, Send, Layout, PaintBucket } from "lucide-react";

interface TextElementState {
    text: string;
    x: number;
    y: number;
    color: string;
    opacity: number;
    textSize: number;
    fontFamily: string;
}

interface CardControlsProps {
    toName: TextElementState;
    fromName: TextElementState;
    wishText: TextElementState;
    activeElement: 'to' | 'from' | 'message' | 'canvas';
    onSelectElement: (el: 'to' | 'from' | 'message' | 'canvas') => void;
    onUpdateElement: (el: 'to' | 'from' | 'message', updates: Partial<TextElementState>) => void;
    onUpdateBackground: (color: string) => void;
    placeholder?: string;
    backgroundColor?: string;
}

const fontOptions = [
    { value: "playfair", label: "Playfair Display", cssVar: "--font-playfair" },
    { value: "roboto", label: "Roboto", cssVar: "--font-roboto" },
    { value: "greatvibes", label: "Great Vibes", cssVar: "--font-great-vibes" },
    { value: "dancing", label: "Dancing Script", cssVar: "--font-dancing" },
    { value: "montserrat", label: "Montserrat", cssVar: "--font-montserrat" },
    { value: "pacifico", label: "Pacifico", cssVar: "--font-pacifico" },
    { value: "amatic", label: "Amatic SC", cssVar: "--font-amatic" },
    { value: "cinzel", label: "Cinzel", cssVar: "--font-cinzel" },
    { value: "satisfy", label: "Satisfy", cssVar: "--font-satisfy" },
    { value: "quicksand", label: "Quicksand", cssVar: "--font-quicksand" },
];

export function CardControls({
    toName,
    fromName,
    wishText,
    activeElement,
    onSelectElement,
    onUpdateElement,
    onUpdateBackground,
    placeholder,
    backgroundColor
}: CardControlsProps) {
    const [topic, setTopic] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);

    const getActiveState = () => {
        switch (activeElement) {
            case 'to': return toName;
            case 'from': return fromName;
            case 'message': return wishText;
            default: return wishText;
        }
    };

    const activeState = getActiveState();

    const generateWish = async () => {
        if (!topic) return;
        setIsGenerating(true);
        try {
            const res = await fetch('/api/ai', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt: topic, aiKey: 'geminixyz' })
            });
            const data = await res.json();
            if (data.success) {
                onUpdateElement('message', { text: data.result });
                onSelectElement('message');
            }
        } catch (e) {
            console.error(e);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <Card className="p-6 space-y-6 bg-white/5 backdrop-blur-md border-white/10 shadow-xl h-full overflow-y-auto custom-scrollbar">
            {/* Element Selector Tabs */}
            <div className="flex p-1 bg-black/20 rounded-lg overflow-x-auto">
                {[
                    { id: 'to', icon: User, label: 'To' },
                    { id: 'message', icon: MessageSquare, label: 'Msg' },
                    { id: 'from', icon: Send, label: 'From' },
                    { id: 'canvas', icon: Layout, label: 'Canvas' }
                ].map((item) => (
                    <button
                        key={item.id}
                        onClick={() => onSelectElement(item.id as any)}
                        className={`flex-1 flex items-center justify-center gap-2 py-2 px-1 text-sm font-medium rounded-md transition-all whitespace-nowrap ${activeElement === item.id
                                ? 'bg-holiday-gold text-holiday-midnight shadow-lg'
                                : 'text-white/60 hover:text-white hover:bg-white/5'
                            }`}
                    >
                        <item.icon className="w-3 h-3" />
                        {item.label}
                    </button>
                ))}
            </div>

            {/* Canvas/Background Controls */}
            {activeElement === 'canvas' ? (
                <div className="space-y-6">
                    <div className="space-y-2">
                        <Label className="text-xs text-muted-foreground flex items-center gap-2">
                            <PaintBucket className="w-3 h-3" /> Background Color
                        </Label>
                        <div className="flex items-center gap-2">
                            <div className="relative w-full h-12">
                                <Input
                                    type="color"
                                    value={backgroundColor || '#ffffff'}
                                    onChange={(e) => onUpdateBackground?.(e.target.value)}
                                    className="absolute inset-0 w-full h-full p-0 border-none bg-transparent cursor-pointer opacity-0"
                                />
                                <div
                                    className="w-full h-full rounded-md border border-white/10 flex items-center justify-center text-sm font-mono shadow-inner transition-colors"
                                    style={{
                                        backgroundColor: backgroundColor || '#ffffff',
                                        color: (backgroundColor === '#ffffff' || !backgroundColor) ? '#000' : '#fff'
                                    }}
                                >
                                    {backgroundColor || '#ffffff'}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="p-4 rounded-lg bg-black/20 text-xs text-muted-foreground">
                        <p>Tip: Use the "Canvas" tab to set a solid background color when no image is selected.</p>
                    </div>
                </div>
            ) : (
                /* Text Controls */
                <>
                    {/* AI Writer (Only for Message) */}
                    {activeElement === 'message' && (
                        <div className="space-y-3 p-4 rounded-xl bg-gradient-to-br from-holiday-red/20 to-holiday-midnight/50 border border-holiday-red/30">
                            <div className="flex items-center gap-2 text-holiday-gold">
                                <Wand2 className="w-4 h-4" />
                                <span className="text-sm font-bold font-serif">AI Wish Writer</span>
                            </div>
                            <div className="flex gap-2">
                                <Input
                                    placeholder="Topic (e.g. Grandma, Boss)"
                                    value={topic}
                                    onChange={(e) => setTopic(e.target.value)}
                                    className="bg-black/20 border-white/10 text-white placeholder:text-white/30 h-9 text-xs"
                                />
                                <Button
                                    onClick={generateWish}
                                    disabled={isGenerating}
                                    size="sm"
                                    className="bg-holiday-gold hover:bg-yellow-500 text-holiday-midnight font-bold border-none"
                                >
                                    {isGenerating ? <div className="animate-spin w-3 h-3 border-2 border-current border-t-transparent rounded-full" /> : "Write"}
                                </Button>
                            </div>
                        </div>
                    )}

                    {/* Content Editor */}
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label className="text-xs text-muted-foreground flex items-center gap-2">
                                <AlignLeft className="w-3 h-3" /> Content
                            </Label>
                            {activeElement === 'message' ? (
                                <textarea
                                    value={activeState.text}
                                    onChange={(e) => onUpdateElement(activeElement, { text: e.target.value })}
                                    placeholder={placeholder}
                                    rows={4}
                                    className="w-full rounded-md border border-white/10 bg-black/20 px-3 py-2 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-holiday-gold"
                                />
                            ) : (
                                <Input
                                    value={activeState.text}
                                    onChange={(e) => onUpdateElement(activeElement, { text: e.target.value })}
                                    className="bg-black/20 border-white/10 text-white"
                                />
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label className="text-xs text-muted-foreground flex items-center gap-2">
                                <Type className="w-3 h-3" /> Font Family
                            </Label>
                            <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto custom-scrollbar pr-1">
                                {fontOptions.map(f => (
                                    <button
                                        key={f.value}
                                        onClick={() => onUpdateElement(activeElement, { fontFamily: f.value })}
                                        style={{ fontFamily: `var(${f.cssVar})` }}
                                        className={`w-full py-2 px-2 text-sm rounded-md border transition-all truncate text-center ${activeState.fontFamily === f.value
                                                ? 'bg-holiday-gold text-holiday-midnight border-holiday-gold shadow-md font-bold'
                                                : 'bg-black/20 border-white/10 text-white hover:bg-white/10 hover:border-white/30'
                                            }`}
                                        title={f.label}
                                    >
                                        {f.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label className="text-xs text-muted-foreground flex items-center gap-2">
                                <Palette className="w-3 h-3" /> Color
                            </Label>
                            <div className="flex items-center gap-2">
                                <div className="relative w-full h-9">
                                    <Input
                                        type="color"
                                        value={activeState.color}
                                        onChange={(e) => onUpdateElement(activeElement, { color: e.target.value })}
                                        className="absolute inset-0 w-full h-full p-0 border-none bg-transparent cursor-pointer opacity-0"
                                    />
                                    <div
                                        className="w-full h-full rounded-md border border-white/10 flex items-center justify-center text-xs font-mono shadow-inner"
                                        style={{ backgroundColor: activeState.color, color: activeState.color === '#ffffff' ? '#000' : '#fff' }}
                                    >
                                        {activeState.color}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4 pt-2">
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <Label className="text-xs text-muted-foreground">Size</Label>
                                    <span className="text-xs text-white/60">{activeState.textSize}px</span>
                                </div>
                                <Slider
                                    value={[activeState.textSize]}
                                    min={12}
                                    max={120}
                                    step={1}
                                    onValueChange={([val]) => onUpdateElement(activeElement, { textSize: val })}
                                    className="py-1"
                                />
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <Label className="text-xs text-muted-foreground">Opacity</Label>
                                    <span className="text-xs text-white/60">{activeState.opacity}%</span>
                                </div>
                                <Slider
                                    value={[activeState.opacity]}
                                    min={0}
                                    max={100}
                                    step={5}
                                    onValueChange={([val]) => onUpdateElement(activeElement, { opacity: val })}
                                    className="py-1"
                                />
                            </div>
                        </div>
                    </div>
                </>
            )}
        </Card>
    );
}
