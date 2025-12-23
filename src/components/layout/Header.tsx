"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, Menu, User, LogIn, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/store/useStore";
import { useAuth } from "@/context/AuthContext";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UsageIndicator } from "@/components/features/UsageIndicator";

export function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { user, userProfile, signInWithGoogle, signOut, loading } = useAuth();

    return (
        <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-900/80 backdrop-blur-md">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="relative">
                        <Sparkles className="h-6 w-6 text-holiday-gold animate-pulse-slow group-hover:rotate-12 transition-transform" />
                        <div className="absolute inset-0 bg-holiday-gold/20 blur-xl rounded-full" />
                    </div>
                    <span className="text-xl font-serif font-bold bg-clip-text text-transparent bg-gradient-to-r from-holiday-gold to-white">
                        Holiday Wishes
                    </span>
                </Link>

                <nav className="hidden md:flex items-center gap-6">
                    <Link href="/christmas" className="text-sm font-medium hover:text-holiday-red transition-colors">
                        Christmas
                    </Link>
                    <Link href="/new-year" className="text-sm font-medium hover:text-holiday-gold transition-colors">
                        New Year
                    </Link>
                    <Link href="/pricing" className="text-sm font-medium hover:text-primary transition-colors">
                        Pricing
                    </Link>
                </nav>
                <div className="flex items-center gap-4">
                    {/* Desktop Auth Buttons */}
                    <div className="hidden md:flex items-center gap-4">
                        {loading ? (
                            <Button variant="ghost" className="h-8 text-xs" disabled>Loading...</Button>
                        ) : user ? (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="sm" className="relative h-8 w-8 rounded-full border border-white/10">
                                        <span className="sr-only">Open user menu</span>
                                        {user.photoURL ? (
                                            <img src={user.photoURL} alt="Avatar" className="rounded-full object-cover w-full h-full" />
                                        ) : (
                                            <User className="h-4 w-4" />
                                        )}
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-64" align="end" forceMount>
                                    <DropdownMenuLabel className="font-normal">
                                        <div className="flex flex-col space-y-1">
                                            <p className="text-sm font-medium leading-none">{user.displayName || "User"}</p>
                                            <p className="text-xs leading-none text-muted-foreground">
                                                {user.email}
                                            </p>
                                        </div>
                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    {/* Desktop Usage Indicator */}
                                    <div className="p-2">
                                        <UsageIndicator />
                                    </div>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem onClick={() => signOut()}>
                                        <LogOut className="mr-2 h-4 w-4" />
                                        <span>Log out</span>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        ) : (
                            <>
                                <Button variant="outline" asChild className="gap-2 h-8 text-xs">
                                    <Link href="/login">
                                        <LogIn className="h-4 w-4" />
                                        Sign In
                                    </Link>
                                </Button>
                                <Button variant="default" asChild className="gap-2 h-8 text-xs bg-holiday-green hover:bg-holiday-green/90 text-white shadow-sm border-0">
                                    <Link href="/login">
                                        Sign Up
                                    </Link>
                                </Button>
                            </>
                        )}

                        {!userProfile?.isSubscribed && (
                            <Button variant="premium" asChild className="h-8 text-xs">
                                <Link href="/pricing">Go Premium</Link>
                            </Button>
                        )}
                    </div>

                    {/* Mobile Menu Toggle */}
                    <div className="md:hidden">
                        <Button variant="ghost" size="icon" className="text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            <Menu className="h-6 w-6" />
                        </Button>
                    </div>
                </div>
            </div>

            {/* Mobile Nav Dropdown */}
            {isMenuOpen && (
                <div className="md:hidden absolute top-16 left-0 w-full bg-slate-900/95 border-b border-white/10 p-4 space-y-4 backdrop-blur-xl animate-in slide-in-from-top-5 max-h-[calc(100vh-4rem)] overflow-y-auto">
                    <nav className="flex flex-col gap-4">
                        <Link href="/christmas" className="text-sm font-medium hover:text-holiday-red transition-colors" onClick={() => setIsMenuOpen(false)}>
                            Christmas
                        </Link>
                        <Link href="/new-year" className="text-sm font-medium hover:text-holiday-gold transition-colors" onClick={() => setIsMenuOpen(false)}>
                            New Year
                        </Link>
                        <Link href="/pricing" className="text-sm font-medium hover:text-primary transition-colors" onClick={() => setIsMenuOpen(false)}>
                            Pricing
                        </Link>

                        <div className="h-px bg-white/10 my-2" />

                        {/* Usage Indicator for Mobile */}
                        <div className="px-2">
                            <UsageIndicator />
                        </div>

                        {loading ? (
                            <div className="text-sm text-muted-foreground px-2">Loading...</div>
                        ) : user ? (
                            <div className="space-y-3">
                                <div className="flex items-center gap-3 px-2">
                                    {user.photoURL ? (
                                        <img src={user.photoURL} alt="Avatar" className="h-8 w-8 rounded-full border border-white/10" />
                                    ) : (
                                        <div className="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center border border-white/10">
                                            <User className="h-4 w-4" />
                                        </div>
                                    )}
                                    <div className="flex flex-col">
                                        <span className="text-sm font-medium">{user.displayName || "User"}</span>
                                        <span className="text-xs text-muted-foreground">{user.email}</span>
                                    </div>
                                </div>
                                <Button variant="ghost" size="sm" className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-900/20" onClick={() => { signOut(); setIsMenuOpen(false); }}>
                                    <LogOut className="mr-2 h-4 w-4" />
                                    Log out
                                </Button>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                <Button variant="outline" asChild className="w-full justify-start gap-2">
                                    <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                                        <LogIn className="h-4 w-4" />
                                        Sign In
                                    </Link>
                                </Button>
                                <Button variant="default" asChild className="w-full justify-start gap-2 bg-holiday-green hover:bg-holiday-green/90 text-white border-0">
                                    <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                                        <Sparkles className="h-4 w-4" />
                                        Sign Up
                                    </Link>
                                </Button>
                            </div>
                        )}

                        {!userProfile?.isSubscribed && (
                            <Button variant="premium" asChild className="w-full justify-center">
                                <Link href="/pricing" onClick={() => setIsMenuOpen(false)}>Go Premium</Link>
                            </Button>
                        )}
                    </nav>
                </div>
            )}
        </header>
    );
}
