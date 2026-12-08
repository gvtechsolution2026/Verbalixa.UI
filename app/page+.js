import Picker from "../components/Picker";
import Contact from "../components/Contact";
import Nav from "../components/Nav";
import HeroBanner from "../components/Banner";
import Strategic from "../components/Strategic";
import Languages from "../components/Languages";
import Results from "../components/Results";
import Workflows from "../components/Workflows";
import Reviews from "../components/Reviews";
import CTA from "../components/CTA";
import Faqs from "../components/Faqs";
import Foot from "../components/Foot";
import Link from "next/link";
import Image from 'next/image';
import { services, products, posts } from "../lib/data";

const steps = [
  ["Discovery call", "Thirty minutes on what is slowing you down. No slides."],
  ["Fixed-scope proposal", "A written plan with a price and dates within three working days."],
  ["Build and migrate", "Weekly demos so you see progress, not status reports."],
  ["Hand over or stay on", "Full documentation, or we keep running it for a flat monthly fee."],
];

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main" className="p-layout__main">
	  	<div>
	  		<HeroBanner />
	  		<Strategic />
	  		<Languages />
	  		<Results />
	  		<Workflows />
	  		<Reviews />
	  		<CTA />
	  		<Faqs />

	  
        <section className="hero">
          <div>
            <h1>IT that keeps up with a team that’s growing fast.</h1>
            <p className="lede">We’re a small group of engineers who run the cloud, security and software behind startups, so your people can get on with the product.</p>
			<Image 
			  src="/images/banner.png" 
			  alt="Banner" 
			  width={132} 
			  height={128} 
			/>
          </div>
          <Picker />
        </section>

        <section id="services" className="section">
          <h2>What we do</h2>
          <ul className="services">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`}><h3>{s.name}</h3></Link>
                <p>{s.short}</p>
                <Link href={`/services/${s.slug}`} className="more">See details</Link>
              </li>
            ))}
          </ul>
        </section>

                <section id="products" className="section tint">
          <h2>Products</h2>
          <div className="products">
            {products.map((x) => (
              <article key={x.name}>
                <small>{x.tag}</small>
                <h3>{x.name}</h3>
                <p>{x.text}</p>
                <strong>{x.price}</strong>
              </article>
            ))}
          </div>
        </section>

        <section id="process" className="section">
          <h2>How a project runs</h2>
          <ol className="steps">
            {steps.map(([t, d], i) => (
              <li key={t}><span>{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>
            ))}
          </ol>
        </section>

                <section id="blog" className="section tint">
          <h2>From the blog</h2>
          <ul className="posts">
            {posts.slice(0, 3).map((x) => (
              <li key={x.slug}>
                <Link href={`/blog/${x.slug}`}><h3>{x.title}</h3></Link>
                <p>{x.summary}</p>
              </li>
            ))}
          </ul>
          <p><Link href="/blog">See all posts</Link></p>
        </section>

        <section id="contact" className="section contact">
          <div>
            <h2>Tell us what’s broken</h2>
            <p>Describe the problem in a few lines. A real engineer replies within one working day.</p>
            <p className="direct">hello@quorumlabs.example</p>
          </div>
          <Contact />
        </section>
		</div>
      </main>

	  <Foot />
    </>
  );
}
