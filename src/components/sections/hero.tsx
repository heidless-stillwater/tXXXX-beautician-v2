import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="container grid grid-cols-1 items-center gap-12 py-12 md:grid-cols-2 lg:py-24">
      <div className="flex flex-col items-start gap-6">
        <h1 className="font-headline text-4xl font-extrabold leading-tight tracking-tighter md:text-5xl lg:text-6xl">
          Radiate Confidence,
          <br />
          Embrace Your Beauty
        </h1>
        <p className="max-w-prose text-lg text-muted-foreground">
          Welcome to BeautiPro, where we believe in enhancing your natural glow.
          Our expert services are tailored to your unique needs, helping you
          look and feel your absolute best.
        </p>
        <div className="flex items-center gap-4">
          <Button size="lg" asChild>
            <a href="#contact">
              Book Now <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="#services">Our Services</a>
          </Button>
        </div>
      </div>
      <div className="relative h-80 w-full overflow-hidden rounded-2xl shadow-2xl md:h-full">
        <Image
          src="https://placehold.co/800x600.png"
          alt="Serene beautician workspace"
          data-ai-hint="beautician serene"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent"></div>
      </div>
    </section>
  );
}
