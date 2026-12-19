import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/page-intro";
import { buttonVariants } from "@/components/ui/button";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "33 Years — Sales, Marketing, Process and Operations",
  description:
    "Thirty-three years of Amit Garga's work in sales and marketing, digital marketing, process re-engineering and operations.",
  path: "/experience",
});

const disciplines = [
  {
    id: "sales",
    title: "Sales and marketing",
    body: "Direct, indirect, retail and luxury, each sold differently. I have led 225 in direct sales, alongside 500 retailers selling postpaid and 30 dealers. Indirect sales ran through dealers, retailers and franchisees, as at Idea and Tata Teleservices. Retail covered 60+ outlets. At Club Mahindra I led a team of 500+ across all functions.",
    evidence: [
      "Idea Cellular, Rajasthan: launched the brand and ran 7,700+ retailers",
      "Tata Teleservices, MP and Chhattisgarh: 26 showrooms and 66 franchisees",
      "Bharti Airtel: distribution across 1.2 lakh+ outlets; launched Airtel Money and Photon+",
    ],
  },
  {
    id: "digital",
    title: "Digital marketing",
    body: "Getting the right customers at a sensible cost, and knowing which content, channel and audience earns them. At Lodha I managed ₹1.5 Cr a month across Google, Instagram, Facebook and LinkedIn. I taught myself SEO in 2007. Since 2023 I use organic, SEO-led content, and the same methods on smaller brands.",
    evidence: [
      "Lodha: acquisition cost down 20% in a year, from ₹1.3 lakh to about ₹1.04 lakh per land parcel of ₹0.25 Cr and above",
      "2023: a ₹10,000 spend on an early ad generated ₹2,00,000 in revenue",
      "2026, as an entrepreneur: acquisition cost brought down to ₹20,000 per ₹1 Cr of property",
    ],
  },
  {
    id: "process",
    title: "Process and process re-engineering",
    body: "Finding where work breaks and redesigning it. At Airtel, as Head of Customer Experience in Karnataka, I rebuilt customer experience across prepaid, postpaid, MPLS, ILP, broadband and DTH. I redesigned provisioning and moved service to digital self-service. Six Sigma Green Belt, trained in Theory of Constraints.",
    evidence: [
      "Major escalations fell from about 24 a day to about one a week",
      "Prepaid provisioning failures cut from 697 to 2 per million",
      "Call centre cost down ₹6 million a month",
    ],
  },
  {
    id: "operations",
    title: "Operations",
    body: "Operations is where strategy meets the work. I am now Head of Operations at Bharati Defence And Infrastructure Limited. Earlier roles covered distribution, retail, customer experience and customer acquisition, most of them with a target, a P&L and a large team. At Club Mahindra the South acquisition engine included 200+ relationship managers and 5 telemarketing hubs with 170+ executives.",
    evidence: [
      "Customer care for 2.2 crore customers in Karnataka at Airtel",
      "Highest yield and lowest acquisition cost in the country at Club Mahindra",
      "In-house operating tools now built for execution, materials, planning and travel cost",
    ],
  },
];

const cases = [
  {
    place: "The House of Abhinandan Lodha",
    role: "Digital Transformation Head · 2022–23",
    scope:
      "Premium real estate, land at an average ticket of ₹25 lakh. The full digital customer lifecycle, from first click to after-sales, with ₹1.5 Cr a month in media.",
    did: "Built a lifecycle framework, a Voice AI system for lead qualification, a channel partner portal, an interactive sales presentation module, and set up the CRM and payment gateway.",
    result:
      "Customer acquisition cost down 20% in a year, from ₹1.3 lakh to about ₹1.04 lakh per land parcel of ₹0.25 Cr and above.",
  },
  {
    place: "Club Mahindra",
    role: "Head, Customer Acquisition (South) · 2016–22",
    scope:
      "A team of 500+ across all functions, including 200+ relationship managers and 5 telemarketing hubs with 170+ executives. 96+ digital holiday events a year.",
    did: "Ran lead generation on propensity models, CRM-linked telemarketing funnels, a sales app and a central lead system. Built an in-house video conferencing tool. Digitised a critical legal onboarding process.",
    result:
      "Highest yield and lowest acquisition cost in the country. The highest Gold Award in Mahindra, awarded by Anand Mahindra, for digitising that onboarding process.",
  },
  {
    place: "Bharti Airtel, Karnataka",
    role: "Head, Customer Experience · 2015–16",
    scope:
      "Customer care for one of Airtel's largest circles: 2.2 crore customers. About 24 escalations a day came for approval.",
    did: "Rebuilt the customer experience across all product lines. Redesigned provisioning and moved service to digital self-service.",
    result:
      "Major escalations fell from about 24 a day to about one a week. Prepaid provisioning failures cut from 697 to 2 per million. Call centre cost down ₹6 million a month.",
  },
];

export default function ExperiencePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "33 Years", path: "/experience" },
        ])}
      />
      <PageIntro
        eyebrow="Second practice"
        title="33 years in sales, marketing, process and operations"
        lede="This is the second of the two practices. It covers sales and marketing, digital marketing, process and process re-engineering, and operations. I started in field sales in 1993. The AI practice sits on top of this work."
      />

      <section className="wrap py-10">
        <nav aria-label="Disciplines" className="flex flex-wrap gap-2">
          {disciplines.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="rounded-full border border-border bg-card px-3 py-1.5 text-sm hover:bg-muted"
            >
              {item.title}
            </a>
          ))}
        </nav>
      </section>

      <section className="wrap space-y-8 pb-16">
        {disciplines.map((item, index) => (
          <article
            key={item.id}
            id={item.id}
            className="scroll-mt-28 rounded-xl border border-border bg-card p-6 md:p-8"
          >
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-copper">
              0{index + 1}
            </p>
            <h2 className="mt-2 font-heading text-3xl">{item.title}</h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
              {item.body}
            </p>
            <ul className="mt-6 grid gap-3 md:grid-cols-3">
              {item.evidence.map((line) => (
                <li
                  key={line}
                  className="rounded-lg bg-muted/70 px-4 py-3 text-sm leading-relaxed"
                >
                  {line}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="border-y border-border bg-card">
        <div className="wrap py-14 md:py-16">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-copper">
            Track record
          </p>
          <h2 className="mt-3 font-heading text-3xl md:text-4xl">
            Three roles, each with a measured result
          </h2>
          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            {cases.map((item) => (
              <article key={item.place} className="border-t border-navy pt-5">
                <h3 className="min-h-[4.5rem] font-heading text-2xl">{item.place}</h3>
                <p className="mt-1 font-mono text-xs text-muted-foreground">
                  {item.role}
                </p>
                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted-foreground">
                      Scope
                    </dt>
                    <dd className="mt-1 leading-relaxed">{item.scope}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted-foreground">
                      What I did
                    </dt>
                    <dd className="mt-1 leading-relaxed text-muted-foreground">
                      {item.did}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted-foreground">
                      Result
                    </dt>
                    <dd className="mt-1 font-medium leading-relaxed">{item.result}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap grid gap-8 py-14 md:grid-cols-2 md:py-16">
        <div>
          <h2 className="font-heading text-3xl">How a piece of work usually starts</h2>
          <ol className="mt-6 space-y-5">
            <li>
              <p className="font-medium">Find the cause</p>
              <p className="mt-1 text-sm text-muted-foreground">
                A review of where the problem starts, whether in marketing, sales
                follow-up, distribution, systems or process. You get a written
                report and a ranked list of fixes.
              </p>
            </li>
            <li>
              <p className="font-medium">Design the fix</p>
              <p className="mt-1 text-sm text-muted-foreground">
                A plan to redesign the process and the tools behind it, including
                where AI, CRM or automation will help and where they will not.
              </p>
            </li>
            <li>
              <p className="font-medium">Work through it together</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Regular working sessions with your leadership team while the fix
                goes in. We review the numbers and decide what to change next.
              </p>
            </li>
          </ol>
        </div>
        <div className="rounded-xl border border-border bg-card p-6 md:p-8">
          <h2 className="font-heading text-2xl">Who it suits</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Founders, CEOs and function heads. Built for businesses at ₹100 Cr
            and above. Smaller businesses can start with a one-time review.
            Strongest fit: real estate, consumer and retail, telecom and
            distribution, leisure and hospitality.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Scope and fees are agreed after a first conversation. Consultation is
            offered in a personal capacity. It is not a service of Bharati
            Defence And Infrastructure Limited.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/career"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-5")}
            >
              Full career
            </Link>
            <Link
              href="/contact"
              className={cn(buttonVariants({ size: "lg" }), "h-11 px-5")}
            >
              Start a conversation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
