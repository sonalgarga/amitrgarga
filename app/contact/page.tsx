import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/page-intro";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site, socialProfiles } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Amit Garga about AI, RPA and technology, or about sales, marketing, process and operations.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <PageIntro
        eyebrow="Contact"
        title="Tell me what is stuck"
        lede="Write in your own words. Say whether the problem sits in AI, RPA and technology, in sales, marketing, process or operations, or across both. I will say whether I can help."
      />

      <section className="wrap grid gap-12 py-14 md:grid-cols-[1.1fr_0.9fr] md:py-16">
        <ContactForm />
        <aside className="space-y-6">
          <div className="rounded-xl border border-border bg-card p-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-copper">
              Direct
            </p>
            <p className="mt-3 font-heading text-3xl">{site.phoneDisplay}</p>
            <div className="mt-4 flex flex-col text-sm">
              <a
                href={`tel:${site.phoneTel}`}
                className="inline-flex min-h-11 items-center underline underline-offset-4"
              >
                Call
              </a>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center underline underline-offset-4"
              >
                WhatsApp
              </a>
              {socialProfiles.map((profile) => (
                <a
                  key={profile.href}
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="inline-flex min-h-11 items-center underline underline-offset-4"
                >
                  {profile.label}
                  {profile.note === "Personal" ? " · personal" : ""}
                </a>
              ))}
            </div>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            LinkedIn is the professional profile. Instagram and Facebook are
            personal.
          </p>
          <div className="rounded-xl bg-navy p-6 text-paper">
            <h2 className="font-heading text-2xl">A useful first note</h2>
            <ul className="mt-4 space-y-2 text-sm text-paper/80">
              <li>What is going wrong, in one or two sentences</li>
              <li>The number that has moved: cost, conversion, time or complaints</li>
              <li>Whether you want a review, a redesign, or a tool built</li>
            </ul>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Consultation is offered in a personal capacity. It is not a service
            of Bharati Defence And Infrastructure Limited. Scope and fees are
            agreed after a first conversation.
          </p>
        </aside>
      </section>
    </>
  );
}
