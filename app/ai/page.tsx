import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/page-intro";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "AI Expert — RPA and Technology",
  description:
    "Amit Garga as an AI expert, with RPA and technology inside that practice: Voice AI, automation with Python, and tools built for sales and operations.",
  path: "/ai",
});

const nested = [
  {
    id: "ai",
    label: "Inside the practice",
    title: "Artificial intelligence",
    body: "AI is the lead of this practice. At Lodha I built a Voice AI system for lead qualification and follow-up. In 2025 I spent the year learning AI in detail and using it on real work. The aim is a usable outcome: a lead that gets followed up, a piece of content that is ready, a cost that comes down.",
  },
  {
    id: "rpa",
    label: "Inside the practice",
    title: "RPA",
    body: "I used AI with Python to automate repetitive work. Photo editing that took two days now takes two hours. Cutting snippets from a podcast was a huge task and now takes an hour. Work that would have needed several people is now done by one. That kept prices competitive when AI hit product photography.",
  },
  {
    id: "technology",
    label: "Inside the practice",
    title: "Technology",
    body: "Technology here means the systems a team actually runs on: websites, CRM, sales apps, lead systems, payment gateways, and in-house tools. In 2007 I designed a website of my own and taught myself SEO. The same habit later took me into performance marketing, and into building tools when a process launch went wrong.",
  },
];

const work = [
  {
    place: "The House of Abhinandan Lodha",
    role: "Digital Transformation Head · 2022–23",
    points: [
      "Voice AI system for lead qualification and follow-up",
      "Channel partner portal and an interactive sales presentation module",
      "CRM and payment gateway set up across the digital customer lifecycle",
    ],
  },
  {
    place: "Club Mahindra",
    role: "Head, Customer Acquisition (South) · 2016–22",
    points: [
      "Sales app and a central lead system",
      "In-house video conferencing tool, adopted across the company during COVID",
      "A legal onboarding process digitised across sales, marketing, IT, customer service, legal and business development",
    ],
  },
  {
    place: "Digital marketing and creative production",
    role: "2023–now",
    points: [
      "AI with Python for editing and repetitive production work",
      "Podcast tool that edits in an hour what used to take several hours",
      "Customised websites, e-commerce sites and ERP tools for organisations",
    ],
  },
  {
    place: "Bharati Defence And Infrastructure Limited",
    role: "Head of Operations · 2026–now",
    points: [
      "In-house tools for execution, material management, and project planning",
      "Travel plan, approval and cost management tool",
      "Built around how the work is done, aimed at efficiency and cost",
    ],
  },
];

export default function AiPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "AI, RPA and Technology", path: "/ai" },
        ])}
      />
      <PageIntro
        eyebrow="First practice"
        title="AI Expert, with RPA and technology inside it"
        lede="This is the first of the two practices. AI leads. RPA is how repetitive work gets automated. Technology is the systems, websites and tools that carry the work. I use all three on sales, marketing and operations — the second practice on this site."
      />

      <section className="wrap py-14 md:py-16">
        <div className="flex flex-wrap gap-2">
          <Badge>AI</Badge>
          <Badge variant="secondary">RPA</Badge>
          <Badge variant="secondary">Technology</Badge>
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {nested.map((item) => (
            <article
              key={item.id}
              id={item.id}
              className="rounded-xl border border-border bg-card p-6"
            >
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-copper">
                {item.label}
              </p>
              <h2 className="mt-3 font-heading text-2xl">{item.title}</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="wrap py-14 md:py-16">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-copper">
            Applied work
          </p>
          <h2 className="mt-3 max-w-2xl font-heading text-3xl md:text-4xl">
            Where AI, RPA and technology have already been put to work
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {work.map((item) => (
              <article key={item.place} className="border-t border-navy pt-5">
                <h3 className="font-heading text-2xl">{item.place}</h3>
                <p className="mt-1 font-mono text-xs text-muted-foreground">
                  {item.role}
                </p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap grid gap-10 py-14 md:grid-cols-2 md:py-16">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-copper">
            How I approach it
          </p>
          <h2 className="mt-3 font-heading text-3xl">
            Learn the technology, then use it on the work
          </h2>
          <div className="mt-5 space-y-4 text-muted-foreground">
            <p>
              Gone are the days when you needed a large tech team to roll out an
              idea, or a heavy investment in an ERP. What would once have cost a
              lakh to build can now be built for thousands. With AI, the gap
              between large organisations and smaller ones is narrowing.
            </p>
            <p>
              Adopting a new technology starts with understanding it, then using
              it for the organisation&apos;s benefit. I build tools around how the
              work is actually done. Each one is aimed at efficiency,
              effectiveness and cost-effectiveness.
            </p>
            <p>
              My advice is simple. If you can, learn the technology, and do not
              be averse to it. AI is here to stay. Knowing it helps you address
              the change, find solutions and keep growing.
            </p>
          </div>
        </div>
        <div className="rounded-xl bg-navy p-7 text-paper md:p-8">
          <h2 className="font-heading text-2xl">Solutions for corporates</h2>
          <p className="mt-4 text-sm leading-relaxed text-paper/80">
            Practical software designed around how your team works: execution
            tracking, request approvals, issue tracking and field photo records,
            plus customised ERP tools and e-commerce websites. When a plan needs
            hands on campaigns and content, I carry that work out.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-paper/80">
            AI sits on top of process. If the sales follow-up, the approvals or
            the cost of delivery are the real problem, that is the 33-year
            practice.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/experience"
              className={cn(
                buttonVariants({ variant: "secondary", size: "lg" }),
                "h-11 px-5",
              )}
            >
              See the 33 years
            </Link>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 border-paper/30 bg-transparent px-5 text-paper hover:bg-paper/10 hover:text-paper",
              )}
            >
              Talk about a build
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
