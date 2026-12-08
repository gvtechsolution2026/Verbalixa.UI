import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "../../../lib/data";
import Nav from "../../../components/Nav";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s ? { title: `${s.name} — Quorum Labs`, description: s.short } : {};
}

export default async function Service({ params }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== slug).slice(0, 3);
  return (
    <>
      <Nav />
      <main className="section detail">
        <Link href="/services" className="back">All services</Link>
        <h1 className="page-title">{s.name}</h1>
        <p className="lede">{s.overview}</p>
        <dl className="facts">
          <div><dt>Best for</dt><dd>{s.forWho}</dd></div>
          <div><dt>Typical timeline</dt><dd>{s.timeline}</dd></div>
        </dl>
        <h2>What’s included</h2>
        <ul className="checks">{s.includes.map((i) => <li key={i}>{i}</li>)}</ul>
        <h2>How it runs</h2>
        <ol className="steps">
          {s.steps.map((t, i) => <li key={t}><span>{i + 1}</span><div><p>{t}</p></div></li>)}
        </ol>
        <p><Link href="/#contact" className="btn">Ask about {s.name.toLowerCase()}</Link></p>
        <h2>Other services</h2>
        <ul className="services">
          {others.map((o) => (
            <li key={o.slug}><Link href={`/services/${o.slug}`}><h3>{o.name}</h3></Link><p>{o.short}</p></li>
          ))}
        </ul>
      </main>
    </>
  );
}
