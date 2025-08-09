import { Button } from "@/components/ui/button";

export default function Cta() {
  return (
    <section id="cta" className="bg-accent">
      <div className="container flex flex-col items-center justify-center gap-6 py-16 text-center md:py-24">
        <h2 className="font-headline text-3xl font-bold tracking-tight text-accent-foreground md:text-4xl">
          Ready to Unveil Your Best Self?
        </h2>
        <p className="max-w-prose text-lg text-accent-foreground/80">
          Your journey to radiant beauty starts here. Schedule your
          personalized consultation today and let us tailor the perfect
          treatment for you.
        </p>
        <Button
          size="lg"
          variant="secondary"
          className="mt-4 scale-110 shadow-lg"
          asChild
        >
          <a href="#contact">Book Your Appointment</a>
        </Button>
      </div>
    </section>
  );
}
