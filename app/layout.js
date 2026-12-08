//import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";
import "../public/css/fonts.css";
import "../public/css/site.css";
import "../public/css/inline.css";

import Script from 'next/script';

//const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
//const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  title: "Verbalixa — AI translation platform",
  description: "Fast, friendly IT leadership and support with no lock-in. AI translation platform with industry-leading AI translation, AI localization, AI content generation, and AI-human workflows. Get lightning-fast support, transparent billing, and fractional CTO leadership. Trusted by businesses worldwide.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      	<body>
			<div id="__nuxt"><div className="p-layout">{children}</div></div>
			<Script src="../js/states.js" strategy="afterInteractive" />
			<Script src="../js/main.js" strategy="afterInteractive" />
		</body>
    </html>
  );
}
