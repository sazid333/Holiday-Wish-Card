"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sparkles, ArrowLeft, Mail, Loader2, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
    const { user, signInWithGoogle, emailSignIn, emailSignUp, loading: authLoading } = useAuth();
    const router = useRouter();
    const [isSignUp, setIsSignUp] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
        name: ""
    });

    useEffect(() => {
        if (!authLoading && user) {
            // Force a hard navigation to ensure state is fresh and user is unstuck
            window.location.href = "/";
        }
    }, [user, authLoading, router]);

    const handleGoogleLogin = async () => {
        setIsLoading(true);
        setError(null);
        try {
            await signInWithGoogle();
        } catch (error: any) {
            console.error("Login failed:", error);
            setError("Google sign-in failed. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleEmailAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        try {
            if (isSignUp) {
                await emailSignUp(formData.email, formData.password, formData.name);
            } else {
                await emailSignIn(formData.email, formData.password);
            }
        } catch (error: any) {
            console.error("Auth failed:", error);
            let msg = "Authentication failed.";
            if (error.code === 'auth/invalid-credential' || error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
                msg = "Invalid email or password.";
            } else if (error.code === 'auth/email-already-in-use') {
                msg = "Email is already in use.";
            } else if (error.code === 'auth/weak-password') {
                msg = "Password should be at least 6 characters.";
            }
            setError(msg);
        } finally {
            setIsLoading(false);
        }
    };

    if (authLoading || user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-950">
                <div className="animate-pulse flex flex-col items-center gap-4">
                    <Sparkles className="h-12 w-12 text-holiday-gold animate-spin-slow" />
                    <p className="text-holiday-gold text-lg font-serif">
                        {user ? "Redirecting to Home..." : "Loading festivities..."}
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 relative overflow-hidden p-4">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('/bg-pattern.svg')] opacity-5" />
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-holiday-red/20 rounded-full blur-[100px] animate-pulse-slow" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-holiday-gold/20 rounded-full blur-[100px] animate-pulse-slow delay-1000" />
            </div>

            <Card className="w-full max-w-md bg-slate-900/80 border-white/10 backdrop-blur-xl relative z-10 shadow-2xl">
                <CardHeader className="text-center space-y-4 pt-8">
                    <Link href="/" className="mx-auto block w-fit hover:scale-105 transition-transform">
                        <div className="relative inline-block">
                            <Sparkles className="h-12 w-12 text-holiday-gold mx-auto mb-2" />
                            <div className="absolute inset-0 bg-holiday-gold/30 blur-xl rounded-full" />
                        </div>
                    </Link>
                    <div className="space-y-2">
                        <CardTitle className="text-2xl md:text-3xl font-serif font-bold bg-clip-text text-transparent bg-gradient-to-r from-holiday-gold to-white">
                            {isSignUp ? "Create Account" : "Welcome Back"}
                        </CardTitle>
                        <CardDescription className="text-slate-300">
                            {isSignUp ? "Sign up to start creating" : "Sign in to your account"}
                        </CardDescription>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6 pb-8">

                    {/* Google Login */}
                    <Button
                        size="lg"
                        variant="outline"
                        className="w-full bg-white text-slate-900 hover:bg-slate-100 font-bold h-12 gap-3 transition-transform hover:scale-[1.02] active:scale-[0.98] border-0"
                        onClick={handleGoogleLogin}
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <Loader2 className="h-5 w-5 animate-spin" />
                        ) : (
                            <svg className="h-5 w-5" viewBox="0 0 24 24">
                                <path
                                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                    fill="#4285F4"
                                />
                                <path
                                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                    fill="#34A853"
                                />
                                <path
                                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                    fill="#FBBC05"
                                />
                                <path
                                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                    fill="#EA4335"
                                />
                            </svg>
                        )}
                        Continue with Google
                    </Button>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-white/10" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-slate-900 px-2 text-slate-500">Or continue with email</span>
                        </div>
                    </div>

                    {/* Email Form */}
                    <form onSubmit={handleEmailAuth} className="space-y-4">
                        {error && (
                            <div className="p-3 rounded-md bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-2">
                                <AlertCircle className="h-4 w-4 shrink-0" />
                                {error}
                            </div>
                        )}

                        {isSignUp && (
                            <div className="space-y-2">
                                <Label htmlFor="name" className="text-slate-300">Name</Label>
                                <Input
                                    id="name"
                                    placeholder="Your name"
                                    className="bg-slate-800/50 border-white/10 text-white placeholder:text-slate-500 focus-visible:ring-holiday-gold"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required
                                    disabled={isLoading}
                                />
                            </div>
                        )}

                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-slate-300">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="hello@example.com"
                                className="bg-slate-800/50 border-white/10 text-white placeholder:text-slate-500 focus-visible:ring-holiday-gold"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                                disabled={isLoading}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password" className="text-slate-300">Password</Label>
                            <Input
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                className="bg-slate-800/50 border-white/10 text-white placeholder:text-slate-500 focus-visible:ring-holiday-gold"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                required
                                minLength={6}
                                disabled={isLoading}
                            />
                        </div>

                        <Button
                            type="submit"
                            className="w-full bg-holiday-gold text-holiday-midnight font-bold hover:bg-yellow-400 transition-colors"
                            disabled={isLoading}
                        >
                            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : (isSignUp ? "Create Account" : "Sign In")}
                        </Button>
                    </form>

                    <div className="text-center text-sm">
                        <span className="text-slate-400">
                            {isSignUp ? "Already have an account?" : "Don't have an account?"}
                        </span>{" "}
                        <button
                            onClick={() => { setIsSignUp(!isSignUp); setError(null); }}
                            className="text-holiday-gold hover:underline font-medium"
                            disabled={isLoading}
                        >
                            {isSignUp ? "Sign In" : "Sign Up"}
                        </button>
                    </div>

                </CardContent>
                <CardFooter className="flex justify-center border-t border-white/10 pt-6">
                    <Link href="/" className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors group">
                        <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                        Back to Home
                    </Link>
                </CardFooter>
            </Card>
        </div>
    );
}
