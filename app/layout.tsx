import "./globals.css";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import { name, role, site, github, linkedin } from "../data/profile";
import { Navigation } from "../components/Navigation";
import CursorSpotlight from "../components/CursorSpotlight";
const sans = Inter({ subsets: ["latin"], variable: "--sans" });
const headline = Fraunces({ subsets: ["latin"], variable: "--headline" });
const mono = JetBrains_Mono({
  weight: "400",
  subsets: ["latin"],
  variable: "--mono",
});
export const metadata = {
  metadataBase: site ? new URL(site) : undefined,
  title: name + " | " + role,
  description:
    "Software Systems student at PSG College of Technology, exploring backend engineering, software architecture and intelligent applications.",
  alternates: site ? { canonical: "/" } : undefined,
  openGraph: { type: "website", siteName: name },
  twitter: { card: "summary_large_image" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={sans.variable + " " + mono.variable + " " + headline.variable}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("portfolio-theme")==="light")document.documentElement.dataset.theme="light"}catch{}`,
          }}
        />
      </head>
      <body>
        <a className="skip-to-content" href="#content">
          Skip to content
        </a>
        <Navigation />
        <CursorSpotlight />
        <div id="page">{children}</div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name,
              url: site,
              jobTitle: role,
              sameAs: [github, linkedin].filter(Boolean),
              affiliation: {
                "@type": "CollegeOrUniversity",
                name: "PSG College of Technology",
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
