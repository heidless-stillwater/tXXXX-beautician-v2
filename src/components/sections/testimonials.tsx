import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Jessica Miller",
    avatar: "JM",
    image: "https://placehold.co/100x100.png",
    imageHint: "woman portrait",
    title: "A truly magical experience!",
    description:
      "My facial was absolutely divine. My skin has never felt so soft and looked so radiant. I can't wait for my next appointment!",
  },
  {
    name: "Sarah Chen",
    avatar: "SC",
    image: "https://placehold.co/100x100.png",
    imageHint: "smiling person",
    title: "The best brows in London.",
    description:
      "I've been going to BeautiPro for my brows for over a year and I wouldn't trust anyone else. Perfect shape every single time.",
  },
  {
    name: "Emily Carter",
    avatar: "EC",
    image: "https://placehold.co/100x100.png",
    imageHint: "happy woman",
    title: "Felt so refreshed and confident.",
    description:
      "The anti-aging treatment worked wonders. I walked out feeling ten years younger. The atmosphere is so calm and professional.",
  },
    {
    name: "Olivia Grace",
    avatar: "OG",
    image: "https://placehold.co/100x100.png",
    imageHint: "woman professional",
    title: "Absolutely flawless makeup.",
    description:
      "Had my makeup done for a wedding and it was perfect. It lasted all night and I got so many compliments. Highly recommended!",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-secondary">
      <div className="container py-16 md:py-24">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">
            What Our Clients Say
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            We are proud to have earned the trust of our amazing clients.
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full"
        >
          <CarouselContent>
            {testimonials.map((testimonial) => (
              <CarouselItem
                key={testimonial.name}
                className="md:basis-1/2 lg:basis-1/3"
              >
                <div className="p-1">
                  <Card className="h-full">
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint={testimonial.imageHint} />
                          <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{testimonial.name}</p>
                          <div className="flex items-center gap-0.5 text-yellow-500">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="h-4 w-4 fill-current" />
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="font-headline text-lg font-medium">"{testimonial.title}"</p>
                      <p className="mt-2 text-muted-foreground">
                        {testimonial.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
    </section>
  );
}
