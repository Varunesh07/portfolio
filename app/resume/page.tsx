import Image from "next/image";
import { Download } from "lucide-react";
import { name, site } from "../../data/profile";
import preview from "../../public/images/resume.png";
export const metadata = {
  title: "Resume | " + name,
  alternates: site ? { canonical: "/resume" } : undefined,
};
export default function Resume() {
  return (
    <main id="content" className="resume-preview">
      <div className="resume-toolbar">
        <h1>Resume</h1>
        <a href="/resume.pdf?download=1" download="Varunesh-S-Resume.pdf">
          <Download aria-hidden size={16} />
          Download PDF
        </a>
      </div>
      <Image
        src={preview}
        alt={name + "’s resume. Use the PDF link for selectable text."}
        unoptimized
        loading="eager"
      />
      <a
        className="original-pdf"
        href="/resume.pdf"
        target="_blank"
        rel="noopener"
      >
        Open original PDF
      </a>
    </main>
  );
}

