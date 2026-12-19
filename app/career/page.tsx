import type { Metadata } from "next";
import Image from "next/image";
import { JsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/page-intro";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Career",
  description:
    "Amit Garga is an AI expert, with thirty-three years from field sales to operations, across telecom, leisure, real estate and digital marketing.",
  path: "/career",
});

const roles = [
  {
    years: "2026 – now",
    title: "Head of Operations",
    org: "Bharati Defence And Infrastructure Limited",
  },
  {
    years: "2023 – now",
    title: "Digital marketing and creative production",
    org: "Mumbai",
  },
  {
    years: "2022 – 2023",
    title: "Digital Transformation Head",
    org: "The House of Abhinandan Lodha",
  },
  {
    years: "2016 – 2022",
    title: "Head, Sales Business Development and Customer Acquisition (South)",
    org: "Mahindra Holidays & Resorts (Club Mahindra)",
  },
  {
    years: "2015 – 2016",
    title: "Head, Customer Experience (Karnataka and Bihar)",
    org: "Bharti Airtel",
  },
  {
    years: "2011 – 2015",
    title: "Distribution Head (Maharashtra and Goa)",
    org: "Bharti Airtel",
  },
  {
    years: "2008 – 2011",
    title: "Circle Retail Head, MP and Chhattisgarh",
    org: "Tata Teleservices",
  },
  {
    years: "2004 – 2008",
    title: "DGM, Zonal Business Head, Rajasthan",
    org: "Idea Cellular",
  },
  {
    years: "2002 – 2004",
    title: "Postpaid and Corporate Business Head, Madhya Pradesh",
    org: "Bharti Airtel",
  },
  {
    years: "2000 – 2002",
    title: "Branch Manager, Jodhpur and Jaipur",
    org: "Essar Cellphone",
  },
  {
    years: "1995 – 2000",
    title: "Resident Engineer to Branch Sales Manager",
    org: "Carrier Aircon",
  },
  {
    years: "1993 – 1994",
    title: "Service Engineer, Bhopal",
    org: "Xerox India",
  },
  {
    years: "1993",
    title: "Sales Officer",
    org: "SIEL, Mumbai",
  },
];

const credentials = [
  { title: "Six Sigma Green Belt", detail: "Process quality" },
  { title: "TBEM Gold Assessor", detail: "Tata Business Excellence Model" },
  {
    title: "Ross Michigan University",
    detail: "Management programme, Mahindra Group nominee",
  },
  { title: "B.E. Electrical Engineering", detail: "MACT (REC), Bhopal" },
];

export default function CareerPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Career", path: "/career" },
        ])}
      />
      <PageIntro
        eyebrow="Career"
        title="An AI expert, with thirty‑three years from field sales to operations"
        lede="The career runs through defence and infrastructure, telecom, leisure, real estate and field sales. AI, with RPA and technology, sits on that operating record."
      />

      <section className="wrap grid gap-10 py-14 md:grid-cols-[0.7fr_1.3fr] md:py-16">
        <Image
          src="/amit-garga.jpg"
          alt="Amit Garga, seated, in a navy blazer"
          width={533}
          height={536}
          priority
          className="h-auto w-full max-w-sm rounded-sm"
        />
        <div className="space-y-4 text-muted-foreground">
          <p className="text-lg leading-relaxed text-foreground">
            I started in field sales in 1993 and worked through service
            engineering at Xerox, air-conditioning sales at Carrier, and telecom
            at Essar, Idea, Tata Teleservices and Airtel. At Mahindra Holidays
            and then Lodha, I moved into digital acquisition.
          </p>
          <p>
            Most of these roles carried a target, a P&amp;L and a large team. I
            am now Head of Operations at Bharati Defence And Infrastructure
            Limited. Since 2023 I have also done digital marketing and creative
            production in Mumbai.
          </p>
          <p>
            In 2007 I designed a website of my own, taught myself SEO and used it
            to generate leads. That learning paid off later, when a process
            launch went badly wrong and I built a tool overnight that carried me
            through the next year.
          </p>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="wrap py-14">
          <h2 className="font-heading text-3xl">Every role, 1993 to now</h2>
          <ol className="mt-8 divide-y divide-border border-y border-border">
            {roles.map((role) => (
              <li
                key={`${role.years}-${role.org}`}
                className="grid gap-1 py-4 md:grid-cols-[140px_1.3fr_1fr] md:gap-6"
              >
                <p className="font-mono text-sm text-muted-foreground">{role.years}</p>
                <p className="font-medium">{role.title}</p>
                <p className="text-muted-foreground">{role.org}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap py-14">
        <h2 className="font-heading text-3xl">Credentials</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {credentials.map((item) => (
            <div key={item.title} className="border-t border-border pt-4">
              <p className="font-medium">{item.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
