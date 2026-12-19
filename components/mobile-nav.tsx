"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { nav, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="outline"
            size="icon-lg"
            className="lg:hidden"
            aria-label="Open menu"
          />
        }
      >
        <Menu />
      </SheetTrigger>
      <SheetContent side="right" className="bg-paper">
        <SheetHeader>
          <SheetTitle>Amit Garga</SheetTitle>
          <SheetDescription>
            Two practices: AI with RPA and technology, and 33 years of operating work.
          </SheetDescription>
        </SheetHeader>
        <nav className="flex flex-col gap-1 px-4" aria-label="Mobile">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="rounded-lg px-2 py-3 text-base hover:bg-muted"
          >
            Home
          </Link>
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-2 py-3 text-base hover:bg-muted"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={whatsappLink("Hello Amit, I would like to discuss a business problem.")}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ size: "lg" }), "mt-4 h-11")}
          >
            WhatsApp Amit
          </a>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
