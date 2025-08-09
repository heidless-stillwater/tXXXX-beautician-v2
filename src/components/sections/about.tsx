import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="bg-secondary">
      <div className="container grid grid-cols-1 items-center gap-12 py-16 md:grid-cols-2 md:py-24">
        <div className="relative aspect-square h-full min-h-[300px] w-full overflow-hidden rounded-2xl shadow-lg">
          <Image
            src="https://placehold.co/600x600.png"
            alt="Portrait of the beautician"
            data-ai-hint="beautician portrait"
            fill
            className="object-cover"
          />
        </div>
        <div className="flex flex-col items-start gap-4">
          <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">
            Meet Your Trusted Beautician
          </h2>
          <p className="text-muted-foreground">
            With over a decade of experience in the beauty industry, I am
            dedicated to providing personalized care that brings out your best
            features. My philosophy is simple: to blend artistry with the latest
            techniques, ensuring every client leaves feeling refreshed,
            confident, and beautiful.
          </p>
          <p className="text-muted-foreground">
            I specialize in a range of treatments, from revitalizing facials to
            meticulous brow shaping. My passion is to help you achieve your
            beauty goals in a relaxing and professional environment.
          </p>
        </div>
      </div>
    </section>
  );
}
