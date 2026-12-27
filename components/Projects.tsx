import Link from "next/link";
import Image from "next/image";
import { FiGithub } from "react-icons/fi";
import { Download, ExternalLink, Folder } from "lucide-react";
import { projects, type Project } from "../data/projects";
import Products from "./Products";
export function ProjectDownloads({ p }: { p: Project }) {
  const downloads = [
    { href: !p.windowsExe && !p.androidApk ? p.product?.release : undefined, platform: "Windows & Android" },
    { href: p.windowsExe, platform: "Windows (EXE)" },
    { href: p.androidApk, platform: "Android (APK)" },
  ];
  return downloads.map(({ href, platform }) =>
    href ? (
      <a
        key={platform}
        className="project-download"
        target="_blank"
        rel="noopener noreferrer"
        href={href}
        aria-label={`Download ${p.title} for ${platform}`}
      >
        <Download aria-hidden />
        Download for {platform}
      </a>
    ) : null,
  );
}
export function Sources({ p }: { p: Project }) {
  return (
    <div className="project-links">
      {Object.entries(p.repositoryLinks).map(([key, url]) => {
        const label = p.title + " " + key + " source";
        return (
          <a
            key={key}
            target="_blank"
            rel="noopener noreferrer"
            href={url}
            aria-label={label}
            title={label}
          >
            <FiGithub aria-hidden />
          </a>
        );
      })}
      {p.liveUrl && (
        <a
          target="_blank"
          rel="noopener noreferrer"
          href={p.liveUrl}
          className="external"
          aria-label={"Open " + p.title + " live site"}
        >
          <ExternalLink />
        </a>
      )}
    </div>
  );
}
const url = (p: Project) => p.liveUrl || Object.values(p.repositoryLinks)[0];
function Title({ p }: { p: Project }) {
  return (
    <h3 className="project-title">
      <a target="_blank" rel="noopener noreferrer" href={url(p)}>
        {p.title}
      </a>
    </h3>
  );
}
function Stack({ p }: { p: Project }) {
  return (
    <ul className="project-tech-list">
      {p.technologies.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}
export default function Projects() {
  return (
    <>
      <section id="work">
        <h2 className="numbered-heading" data-reveal="">
          Featured Work
        </h2>
        <ul className="ProjectsGrid">
          {projects
            .filter((p) => p.featured)
            .map((p, i) => (
              <li className="Project" key={p.id} data-reveal={i * 100}>
                <div className="project-content">
                  <div>
                    <p className="project-overline">Featured Project</p>
                    <Title p={p} />
                    <div className="project-description">
                      <p>
                        {p.description} {p.detail}
                      </p>
                    </div>
                    <Stack p={p} />
                    <Sources p={p} />
                  </div>
                </div>
                <div className="project-image">
                  {p.image && (
                    <a target="_blank" rel="noopener noreferrer" href={url(p)}>
                      <Image
                        className="img"
                        src={p.image}
                        unoptimized={p.preserveScreenshot}
                        width={p.imageSize?.[0] ?? 800}
                        height={p.imageSize?.[1] ?? 450}
                        sizes="(max-width:768px) 100vw, 580px"
                        alt={p.imageAlt || p.title}
                      />
                    </a>
                  )}
                </div>
              </li>
            ))}
        </ul>
      </section>
      <Products />
      <section className="ProjectsSection" id="noteworthy">
        <h2 data-reveal="">Other Noteworthy Projects</h2>
        <ul className="projects-grid">
          {projects
            .filter((p) => !p.featured && !p.product && !p.archiveOnly)
            .map((p, i) => (
              <li className="Card" key={p.id} data-reveal={100 * i}>
                <div className="project-inner">
                  <div>
                    <div className="project-top">
                      <div className="folder">
                        <Folder />
                      </div>
                      <Sources p={p} />
                    </div>
                    <Title p={p} />
                    <div className="project-description">
                      <p>
                        {p.collaborative ? "Team project. " : ""}
                        {p.description}
                      </p>
                    </div>
                  </div>
                  <Stack p={p} />
                </div>
              </li>
            ))}
        </ul>
        <Link
          className="archive-link"
          target="_blank"
          rel="noopener noreferrer"
          href="/archive"
        >
          View Archive
          <ExternalLink size={16} aria-hidden />
        </Link>
      </section>
    </>
  );
}
