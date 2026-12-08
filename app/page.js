import Picker from "../components/Picker";
import Contact from "../components/Contact";
import Nav from "../components/Nav";
import HeroBanner from "../components/HeroBanner";
import Strategic from "../components/Strategic";
import Languages from "../components/Languages";
import Results from "../components/Results";
import Workflows from "../components/Workflows";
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
	  		<CTA />
	  		<Faqs />
		</div>
      </main>

	  <Foot />
    </>
  );
}
