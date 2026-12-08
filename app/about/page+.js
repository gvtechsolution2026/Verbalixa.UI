import Link from "next/link";
import Nav from "../../components/Nav";
import CTA from "../../components/CTA";
import Foot from "../../components/Foot";
import { team, values } from "../../lib/data";

export const metadata = {
  title: "About — Quorum Labs",
  description: "A small team of engineers who run IT for growing companies.",
};

export default function About() {
  return (
    <>
      <Nav />
      <main className="section detail">
	  	<div>
        <h1 className="page-title">We started Quorum Labs because small teams deserve good IT.</h1>
        <p className="lede">Founded in 2021, we’re a team of engineers who got tired of watching growing companies choose between an expensive IT department and a pile of loose tools. We work as your IT team, on a fixed scope and a flat price.</p>

        <dl className="facts stats">
          <div><dt>Founded</dt><dd>2021</dd></div>
          <div><dt>Customers</dt><dd>60+ companies</dd></div>
          <div><dt>Team</dt><dd>18 people, fully remote</dd></div>
        </dl>

        <h2>How we work</h2>
        <ul className="services">
          {values.map(([t, d]) => (
            <li key={t}><h3>{t}</h3><p>{d}</p></li>
          ))}
        </ul>

        <h2>The team</h2>
        <div className="products team">
          {team.map((m) => (
            <article key={m.name}>
              <div className="avatar" aria-hidden="true">{m.name.split(" ").map((w) => w[0]).join("")}</div>
              <h3>{m.name}</h3>
              <small>{m.role}</small>
              <p>{m.bio}</p>
            </article>
          ))}
        </div>

        <h2>Work with us</h2>
        <p>Tell us what you’re trying to fix and we’ll reply within one working day.</p>
        <p><Link href="/#contact" className="btn">Get in touch</Link></p>
			<CTA />
			</div>
      </main>
	  <Foot />
    </>
  );
}
