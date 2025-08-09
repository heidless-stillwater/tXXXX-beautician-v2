import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Phone } from "lucide-react";
import { Logo } from "../logo";
import { ThemeSwitcher } from "../theme-switcher";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Pro Tips", href: "#ai-pro-tips" },
  { name: "Testimonials", href: "#testimonials" },
];

export default function Header() {
  return (
    <header
      id="home"
      className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
    >
      <div className="container flex h-20 items-center justify-between">
        <a href="#home" aria-label="Go to homepage">
          <Logo />
        </a>
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-headline text-[18px] font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center gap-2 text-[18px] font-medium text-muted-foreground">
            <Phone className="h-4 w-4" />
            <span>1234 567 890</span>
          </div>
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <ThemeSwitcher />
          <Button asChild className="text-[18px]">
            <a href="#contact">Start Here</a>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="md:hidden">
              <Menu className="h-4 w-4" />
              <span className="sr-only">Open menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <div className="mt-8 flex flex-col gap-6">
              <a href="#home" className="mb-4">
                <Logo />
              </a>
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-headline text-lg font-medium"
                >
                  {link.name}
                </a>
              ))}
              <div className="mt-4 flex items-center gap-2 font-medium">
                <Phone className="h-5 w-5" />
                <span>1234 567 890</span>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <Button asChild>
                  <a href="#contact">Start Here</a>
                </Button>
                <ThemeSwitcher />
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
