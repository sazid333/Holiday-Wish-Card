import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AdSlot } from "@/components/features/AdSlot";
import { Sparkles, PartyPopper, Gift, TreePine, Snowflake, Clock } from "lucide-react";

import { getDynamicCards } from "@/lib/server/cardUtils";
import { CardTile } from "@/components/features/CardTile";
import { LandingPageInput } from "@/components/features/LandingPageInput";

export default function Home() {
  const christmasCards = getDynamicCards("christmas");
  const newYearCards = getDynamicCards("new-year");

  // Combine and Shuffle
  const allCards = [...christmasCards, ...newYearCards].sort(() => Math.random() - 0.5);

  return (
    <div className="space-y-8 md:space-y-12">
      {/* Hero Section */}
      <section className="text-center py-8 md:py-10 space-y-4 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-holiday-red/10 via-transparent to-holiday-green/10 blur-3xl -z-10" />
        <h1 className="text-5xl md:text-7xl font-serif font-bold tracking-tight text-glow mb-4">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-holiday-red via-holiday-gold to-holiday-green">
            Share the Magic
          </span>
          <br />
          <span className="text-foreground">of the Season</span>
        </h1>
        <p className="text-sm md:text-base text-muted-foreground max-w-xl mx-auto font-light">
          Create and send beautiful, AI-powered Christmas and New Year greetings.
          Make every wish count with our premium holiday card collection.
        </p>
        <div className="pt-6 w-full px-4">
          <LandingPageInput />
          <p className="text-xs text-muted-foreground mt-3">
            or <Link href="/christmas" className="underline hover:text-holiday-gold">browse all designs</Link>
          </p>
        </div>
      </section>

      {/* Category Selection */}
      <section className="py-2 md:py-8">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-center mb-6 text-glow">Choose Your Occasion</h2>
        <div className="grid grid-cols-2 gap-3 md:gap-8 max-w-4xl mx-auto px-2 md:px-0">
          {/* Christmas Tile - Immersive Red/Green Theme (Kept Red as requested) */}
          <Link href="/christmas" className="group relative overflow-hidden rounded-2xl md:rounded-3xl aspect-[2/3] md:aspect-[4/3] flex items-center justify-center transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-holiday-red/20 border border-white/10">
            {/* Dynamic Background - Original Red Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-holiday-red/80 via-holiday-red/40 to-holiday-green/40 opacity-80 group-hover:opacity-100 transition-all duration-500" />
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/snow.png')] opacity-30 mix-blend-overlay" />

            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-holiday-gold/30 rounded-full blur-3xl animate-pulse-slow" />
              <div className="absolute bottom-0 right-0 w-full h-1/3 bg-gradient-to-t from-white/20 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 text-center space-y-2 md:space-y-4 flex flex-col items-center p-3 md:p-6 w-full">
              <div className="relative w-20 h-20 md:w-32 md:h-32 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                {/* Glow behind */}
                <div className="absolute inset-0 bg-holiday-gold/20 blur-3xl rounded-full animate-pulse-slow" />

                {/* Colorful Christmas Tree */}
                <div className="relative w-16 h-16 md:w-24 md:h-24 animate-float">
                  {/* Tree Body */}
                  <TreePine className="w-full h-full text-holiday-green drop-shadow-lg filter brightness-110" />

                  {/* Star on Top */}
                  <Sparkles className="absolute -top-1 left-1/2 -translate-x-1/2 w-4 h-4 md:w-6 md:h-6 text-holiday-gold animate-pulse fill-holiday-gold" />

                  {/* Ornaments */}
                  <div className="absolute top-1/3 left-1/3 w-1 h-1 md:w-2 md:h-2 bg-holiday-red rounded-full animate-bounce delay-100 shadow-sm" />
                  <div className="absolute top-1/2 right-1/3 w-1 h-1 md:w-2 md:h-2 bg-blue-400 rounded-full animate-bounce delay-300 shadow-sm" />
                  <div className="absolute bottom-1/3 left-1/4 w-1 h-1 md:w-2 md:h-2 bg-holiday-gold rounded-full animate-bounce delay-500 shadow-sm" />
                  <div className="absolute bottom-1/4 right-1/4 w-1 h-1 md:w-2 md:h-2 bg-purple-400 rounded-full animate-bounce delay-700 shadow-sm" />
                  <div className="absolute bottom-1/3 right-1/2 w-1 h-1 md:w-2 md:h-2 bg-holiday-red rounded-full animate-bounce delay-200 shadow-sm" />

                  {/* Snowflakes */}
                  <Snowflake className="absolute -top-2 -right-2 w-3 h-3 md:w-4 md:h-4 text-white/80 animate-spin-slow" />
                  <Snowflake className="absolute bottom-0 -left-2 w-2 h-2 md:w-3 md:h-3 text-white/60 animate-bounce delay-1000" />
                </div>
              </div>
              <div className="space-y-0.5 md:space-y-1 w-full flex flex-col items-center justify-center">
                <h3 className="text-xl md:text-3xl font-serif font-bold text-red-700 drop-shadow-md text-center">Christmas</h3>
                <p className="text-[10px] md:text-xs font-medium text-white/90 tracking-wide uppercase text-center">Spread the Joy</p>
              </div>
            </div>
          </Link>

          {/* New Year Tile - Dark/Blended Theme with Gold Gradient Header */}
          <Link href="/new-year" className="group relative overflow-hidden rounded-2xl md:rounded-3xl aspect-[2/3] md:aspect-[4/3] flex items-center justify-center transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-holiday-gold/20 border border-white/5 bg-black/40 backdrop-blur-sm">
            {/* Dynamic Background - Subtle Glow only on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-holiday-gold/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />

            {/* Decorative Elements */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute -bottom-10 -right-10 w-56 h-56 bg-holiday-gold/10 rounded-full blur-3xl animate-pulse opacity-30" />
            </div>

            {/* Content */}
            <div className="relative z-10 text-center space-y-2 md:space-y-4 flex flex-col items-center p-3 md:p-6 w-full">
              <div className="relative w-20 h-20 md:w-32 md:h-32 flex items-center justify-center">
                <div className="absolute inset-0 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 shadow-inner" />
                <Clock className="relative z-10 w-12 h-12 md:w-20 md:h-20 text-holiday-gold drop-shadow-lg animate-float" />
                <PartyPopper className="absolute -top-1 -right-1 md:-top-2 md:-right-2 w-6 h-6 md:w-10 md:h-10 text-holiday-red animate-bounce" />
                <Sparkles className="absolute bottom-1 -left-1 md:bottom-2 md:-left-2 w-5 h-5 md:w-8 md:h-8 text-holiday-gold animate-pulse" />
              </div>
              <div className="space-y-0.5 md:space-y-1 w-full flex flex-col items-center justify-center">
                <h3 className="text-xl md:text-3xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-holiday-gold via-white to-holiday-gold drop-shadow-sm text-center">New Year</h3>
                <p className="text-[10px] md:text-xs font-medium text-white/50 tracking-wide uppercase text-center">Celebrate 2026</p>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Shuffled Collection */}
      <section className="space-y-6">
        <div className="flex items-center justify-between px-4 md:px-0">
          <h3 className="text-2xl font-serif font-bold text-glow">Trending Holiday Cards</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-2 md:px-0">
          {allCards.map((card, index) => {
            const items = [];
            // Push the card
            items.push(<CardTile key={card.id} {...card} />);

            // Push Ad after every 4th card (4, 8, 12...)
            // Verify we aren't at the very end to avoid dangling ads if desired, 
            // but usually ads at the end are fine or strictly between content.
            // Let's stick to strict "every 4 items" flow.
            if ((index + 1) % 4 === 0) {
              items.push(
                <div key={`ad-feed-${index}`} className="h-full w-full min-h-[300px] col-span-1">
                  <AdSlot placement="in-feed" className="h-full w-full" />
                </div>
              );
            }
            return items;
          })}
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="max-w-5xl mx-auto text-center space-y-6 px-4 md:px-0">
        <h2 className="text-2xl md:text-3xl font-serif font-bold">Simple Pricing</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
          <Card className="border-border/50">
            <CardContent className="p-4 md:p-6 space-y-1 md:space-y-3">
              <h3 className="font-bold text-base md:text-lg">Free</h3>
              <p className="text-xl md:text-2xl font-serif font-bold">$0</p>
              <p className="text-[10px] md:text-xs text-muted-foreground">Christmas + New Year<br />2 Total Downloads</p>
            </CardContent>
          </Card>
          <Card className="border-holiday-gold shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-holiday-gold text-[10px] md:text-xs font-bold px-2 md:px-3 py-1 rounded-bl-lg">POPULAR</div>
            <CardContent className="p-4 md:p-6 space-y-1 md:space-y-3">
              <h3 className="font-bold text-base md:text-lg text-holiday-midnight">Premium</h3>
              <p className="text-xl md:text-2xl font-serif font-bold">$4.99</p>
              <p className="text-[10px] md:text-xs text-muted-foreground">Unlimited Downloads<br />AI Tools + Ad-Free</p>
            </CardContent>
          </Card>
          <Card className="border-border/50 col-span-2 md:col-span-1">
            <CardContent className="p-4 md:p-6 space-y-1 md:space-y-3">
              <h3 className="font-bold text-base md:text-lg">Business</h3>
              <p className="text-xl md:text-2xl font-serif font-bold">$99</p>
              <p className="text-[10px] md:text-xs text-muted-foreground">Branded cards<br />Bulk Export</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Bottom Ad */}
      <AdSlot placement="bottom" />
    </div >
  );
}
