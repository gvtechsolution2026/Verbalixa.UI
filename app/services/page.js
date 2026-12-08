import Link from "next/link";
import { services } from "../../lib/data";
import Nav from "../../components/Nav";

export const metadata = { title: "Services — Quorum Labs" };

export default function Services() {
  return (
    <>
      <Nav />
      <main className="section">
        <h1 className="page-title">Services</h1>
        <ul className="services">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`}><h2>{s.name}</h2></Link>
              <p>{s.short}</p>
              <small>{s.timeline}</small><br />
              <Link href={`/services/${s.slug}`} className="more">See details</Link>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
