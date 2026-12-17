import "./globals.css";
import { Source_Sans_3, Fira_Mono } from "next/font/google";
import { name, role, site, github, email, linkedin } from "../data/profile";
import { Navigation } from "../components/Navigation";
import { FiGithub, FiLinkedin } from "react-icons/fi";
const sans = Source_Sans_3({ subsets: ["latin"], variable: "--sans" });
const mono = Fira_Mono({
  weight: "400",
  subsets: ["latin"],
  variable: "--mono",
});
function Social({ mobile = false }: { mobile?: boolean }) {
  return (
    <ul className={mobile ? "" : "SocialList"}>
      <li>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href={github}
          aria-label="GitHub"
        >
          <FiGithub />
        </a>
      </li>
      <li>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href={linkedin}
          aria-label="LinkedIn"
        >
          <FiLinkedin />
        </a>
      </li>
    </ul>
  );
}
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
      className={sans.variable + " " + mono.variable}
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
        <div id="page">
          <div role="region" aria-label="Social profiles" className="rail left">
            <Social />
          </div>
          <div role="region" aria-label="Email" className="rail right">
            <div className="LinkWrapper">
              <a href={"mailto:" + email}>{email}</a>
            </div>
          </div>
          {children}
          <footer className="Footer">
            <div className="SocialLinks">
              <Social mobile />
            </div>
          </footer>
        </div>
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
