import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  const contactDetails = [
    {
      icon: <MapPin className="h-6 w-6 text-primary" />,
      label: "Address",
      value: "Woodberry Down, London N4 2TG",
    },
    {
      icon: <Phone className="h-6 w-6 text-primary" />,
      label: "Phone",
      value: "1234 567 890",
    },
    {
      icon: <Mail className="h-6 w-6 text-primary" />,
      label: "Email",
      value: "test@test.com",
    },
  ];

  return (
    <section id="contact" className="container py-16 md:py-24">
      <div className="mb-12 text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">
          Get in Touch
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
          Have a question or ready to book? Reach out to us!
        </p>
      </div>

      <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline">Send a Message</CardTitle>
            <CardDescription>
              We'll get back to you as soon as possible.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" placeholder="Your Name" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="your@email.com" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Your message..."
                  className="min-h-[120px]"
                />
              </div>
              <Button type="submit" className="w-full">
                Send Message
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-8">
          {contactDetails.map((detail) => (
            <div key={detail.label} className="flex items-start gap-4">
              <div className="rounded-lg bg-primary/10 p-4">{detail.icon}</div>
              <div>
                <h3 className="font-headline text-lg font-semibold">
                  {detail.label}
                </h3>
                <p className="text-muted-foreground">{detail.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
