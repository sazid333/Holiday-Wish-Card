import Link from "next/link";

export function Footer() {
    return (
        <footer className="border-t border-white/10 bg-slate-900/50 backdrop-blur-sm mt-auto">
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="font-serif text-lg font-bold mb-4">Holiday Wishes</h3>
                        <p className="text-sm text-muted-foreground max-w-xs">
                            Send beautiful, AI-powered Christmas and New Year greetings instantly.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-medium mb-4">Product</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/christmas">Christmas Cards</Link></li>
                            <li><Link href="/new-year">New Year Cards</Link></li>
                            <li><Link href="/pricing">Pricing</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-medium mb-4">Legal</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/privacy">Privacy Policy</Link></li>
                            <li><Link href="/terms">Terms of Service</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} Holiday Wishes. All rights reserved.</p>
                </div>
                {/* Bottom Ad Slot Placeholder */}
                <div className="mt-8 h-24 w-full bg-gray-100 rounded-lg flex items-center justify-center border border-dashed border-gray-300">
                    <span className="text-xs text-gray-400">Ad Space</span>
                </div>
            </div>
        </footer>
    );
}
