import Link from "next/link";
import { MobileNav } from "@/components/mobile-nav";
import { buttonVariants } from "@/components/ui/button";
import { nav, site, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-paper/90 backdrop-blur-md">
      <div className="wrap flex items-center justify-between gap-4 py-4">
        <Link href="/" className="min-w-0">
          <span className="block font-heading text-xl leading-none tracking-tight">
            {site.name}
          </span>
          <span className="mt-1 block font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted-foreground">
            AI · RPA · 33 years
          </span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={whatsappLink("Hello Amit, I would like to discuss a business problem.")}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ size: "lg" }), "h-10 px-4")}
          >
            WhatsApp
          </a>
        </nav>
        <MobileNav />
      </div>
    </header>
  );
}
