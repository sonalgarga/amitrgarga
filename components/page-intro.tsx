export function PageIntro({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede: string;
}) {
  return (
    <section className="border-b border-border">
      <div className="wrap py-14 md:py-20">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-copper">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-4xl font-heading text-4xl leading-[1.08] tracking-tight md:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {lede}
        </p>
      </div>
    </section>
  );
}
