import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="wrap py-24">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-copper">
        Page not found
      </p>
      <h1 className="mt-4 font-heading text-4xl">This page is not on the site</h1>
      <p className="mt-4 max-w-xl text-muted-foreground">
        The site is organised around two practices: AI with RPA and technology,
        and 33 years in sales, marketing, process and operations.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className={cn(buttonVariants({ size: "lg" }), "h-11 px-5")}>
          Home
        </Link>
        <Link
          href="/ai"
          className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-5")}
        >
          AI practice
        </Link>
        <Link
          href="/experience"
          className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-5")}
        >
          33 years
        </Link>
      </div>
    </section>
  );
}
