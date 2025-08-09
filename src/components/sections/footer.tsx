import { Logo } from "../logo";

const navLinks = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="container flex flex-col items-center justify-between gap-6 py-8 sm:flex-row">
        <Logo />
        <nav className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    {link.name}
                </a>
            ))}
        </nav>
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} BeautiPro. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
