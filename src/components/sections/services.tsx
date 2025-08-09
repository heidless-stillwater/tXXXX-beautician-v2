import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Gem, Leaf, Eye, Droplets, Sun, Sparkles } from "lucide-react";

const services = [
  {
    icon: <Leaf className="h-8 w-8 text-primary" />,
    title: "Revitalizing Facials",
    description:
      "Customized facials to cleanse, exfoliate, and nourish your skin, promoting a clear, well-hydrated complexion.",
    price: "From £75",
  },
  {
    icon: <Eye className="h-8 w-8 text-primary" />,
    title: "Lash & Brow Tinting",
    description:
      "Enhance your natural lashes and brows with professional tinting for a fuller, more defined look.",
    price: "From £40",
  },
  {
    icon: <Gem className="h-8 w-8 text-primary" />,
    title: "Microdermabrasion",
    description:
      "A minimally invasive procedure to renew overall skin tone and texture. It can improve the appearance of sun damage.",
    price: "From £90",
  },
  {
    icon: <Droplets className="h-8 w-8 text-primary" />,
    title: "Hydration Therapy",
    description:
      "Intensive moisturizing treatments to combat dryness and restore your skin's natural moisture barrier.",
    price: "From £65",
  },
  {
    icon: <Sun className="h-8 w-8 text-primary" />,
    title: "Anti-Aging Treatments",
    description:
      "Advanced treatments designed to reduce the appearance of fine lines, wrinkles, and promote youthful skin.",
    price: "From £120",
  },
  {
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    title: "Expert Makeup Artistry",
    description:
      "Professional makeup application for special occasions, using high-quality products to create a flawless finish.",
    price: "From £80",
  },
];

export default function Services() {
  return (
    <section id="services" className="container py-16 md:py-24">
      <div className="mb-12 text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">
          Our Signature Services
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
          Discover our range of professional treatments designed to make you
          shine.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <Card key={service.title} className="flex flex-col transition-transform hover:scale-105 hover:shadow-xl">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="rounded-lg bg-primary/10 p-3">{service.icon}</div>
              <div>
                <CardTitle className="font-headline text-lg">{service.title}</CardTitle>
                <CardDescription className="font-bold text-primary">{service.price}</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{service.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
