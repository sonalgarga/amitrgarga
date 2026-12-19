import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { defaultDescription, pageMetadata } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  description: defaultDescription,
  path: "/",
});

const proofs = [
  {
    figure: "₹1.5 Cr",
    text: "Monthly media spend managed across Google, Instagram, Facebook and LinkedIn at Lodha.",
  },
  {
    figure: "−20%",
    text: "Customer acquisition cost in a year, from ₹1.3 lakh to about ₹1.04 lakh per land parcel of ₹0.25 Cr+ at Lodha.",
  },
  {
    figure: "697 → 2",
    text: "Prepaid provisioning failures per million in Karnataka at Airtel, after the process was rebuilt.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="border-b border-border">
        <div className="wrap grid items-center gap-12 py-14 md:grid-cols-[1.15fr_0.85fr] md:py-20">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-copper">
              Two practices. One operating career.
            </p>
            <h1 className="mt-4 font-heading text-4xl leading-[1.05] tracking-tight md:text-6xl">
              Amit Garga
              <span className="mt-2 block text-copper">AI expert.</span>
              <span className="block text-copper">33 years in the work.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              I help businesses put AI, RPA and technology to work, and I bring
              33 years in sales and marketing, digital marketing, process
              re-engineering and operations. The roles include Airtel, Club
              Mahindra and The House of Abhinandan Lodha. I am now Head of
              Operations at Bharati Defence And Infrastructure Limited.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/ai"
                className={cn(buttonVariants({ size: "lg" }), "h-11 px-5")}
              >
                AI, RPA and technology
              </Link>
              <Link
                href="/experience"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-11 px-5",
                )}
              >
                33 years of experience
              </Link>
            </div>
            <p className="mt-6 font-mono text-sm text-muted-foreground">
              WhatsApp or call{" "}
              <a
                href={`tel:${site.phoneTel}`}
                className="inline-flex min-h-11 items-center text-foreground"
              >
                {site.phoneDisplay}
              </a>
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <Image
              src="/amit-garga.jpg"
              alt="Amit Garga, seated, in a navy blazer"
              width={533}
              height={536}
              priority
              className="h-auto w-full rounded-sm object-cover"
            />
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
              Mumbai · Head of Operations
            </p>
          </div>
        </div>
      </section>

      <section className="wrap py-16 md:py-20" aria-labelledby="pillars-heading">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-copper">
            The structure of this site
          </p>
          <h2 id="pillars-heading" className="mt-3 font-heading text-3xl md:text-4xl">
            Two major points
          </h2>
          <p className="mt-4 text-muted-foreground">
            Everything else sits under one of these. AI is the first practice.
            RPA and technology sit inside it. The second is the operating career
            those tools have to serve.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <article className="flex flex-col rounded-xl bg-navy p-7 text-paper md:p-9">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-paper/60">
              01 · First practice
            </p>
            <h3 className="mt-4 font-heading text-3xl md:text-4xl">AI Expert</h3>
            <p className="mt-4 text-paper/80">
              Artificial intelligence, applied to sales, follow-up, editing,
              planning and cost. RPA and technology sit inside this practice.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-paper/85">
              <li>
                <span className="font-medium text-paper">AI.</span> Voice AI for
                lead qualification at Lodha. A year spent learning AI and using
                it on real work.
              </li>
              <li>
                <span className="font-medium text-paper">RPA.</span> AI with
                Python to automate repetitive work. Photo editing from two days
                to two hours. Podcast cuts from several hours to one.
              </li>
              <li>
                <span className="font-medium text-paper">Technology.</span> Sales
                apps, CRM, websites, and in-house tools for execution, materials,
                planning and travel cost.
              </li>
            </ul>
            <Link
              href="/ai"
              className={cn(
                buttonVariants({ variant: "secondary", size: "lg" }),
                "mt-8 h-11 w-fit px-5",
              )}
            >
              Open the AI practice
            </Link>
          </article>

          <article className="flex flex-col rounded-xl border border-border bg-card p-7 md:p-9">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-copper">
              02 · Second practice
            </p>
            <h3 className="mt-4 font-heading text-3xl md:text-4xl">
              33 years of experience
            </h3>
            <p className="mt-4 text-muted-foreground">
              Sales and marketing, digital marketing, process and process
              re-engineering, and operations. Most of these roles carried a
              target, a P&amp;L and a large team.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-foreground/85">
              <li>
                <span className="font-medium">Sales and marketing.</span> Direct,
                indirect, retail and luxury. 1.2 lakh+ outlets at Airtel.
              </li>
              <li>
                <span className="font-medium">Digital marketing.</span> ₹1.5 Cr a
                month in media at Lodha, and acquisition cost down 20% in a year.
              </li>
              <li>
                <span className="font-medium">Process re-engineering.</span>{" "}
                Escalations from about 24 a day to about one a week at Airtel.
                Six Sigma Green Belt.
              </li>
              <li>
                <span className="font-medium">Operations.</span> Head of
                Operations now, after customer experience, distribution and
                large-team leadership.
              </li>
            </ul>
            <Link
              href="/experience"
              className={cn(buttonVariants({ size: "lg" }), "mt-8 h-11 w-fit px-5")}
            >
              Open the 33-year practice
            </Link>
          </article>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="wrap grid gap-8 py-12 md:grid-cols-3">
          {proofs.map((item) => (
            <div key={item.figure}>
              <p className="font-heading text-4xl tracking-tight">{item.figure}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-copper">
              Where the two meet
            </p>
            <h2 className="mt-3 font-heading text-3xl md:text-4xl">
              Technology is useful when the process is understood
            </h2>
          </div>
          <div className="space-y-4 text-muted-foreground">
            <p>
              The catch, as I have seen it, is one person with the right mix:
              experience, a strong grasp of process and process re-engineering, a
              working knowledge of AI, and the technical side — websites and data
              analytics. That person can reshape digital processes and save real
              cost.
            </p>
            <p>
              I started in field sales in 1993. I taught myself websites and SEO
              in 2007. I have since built Voice AI, automation and operating
              tools because the work needed them. The 33 years tell me where to
              look. The AI practice is how the fix gets built.
            </p>
            <Link
              href="/career"
              className="inline-flex min-h-11 items-center text-foreground underline underline-offset-4"
            >
              See the career, 1993 to now
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-navy text-paper">
        <div className="wrap flex flex-col gap-6 py-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-paper/60">
              Start with the problem
            </p>
            <h2 className="mt-3 max-w-xl font-heading text-3xl md:text-4xl">
              Tell me what is stuck. I will say where I would look first.
            </h2>
          </div>
          <a
            href={whatsappLink("Hello Amit, I would like to discuss a business problem.")}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "secondary", size: "lg" }),
              "h-11 px-5",
            )}
          >
            Message on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
