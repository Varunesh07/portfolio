import { name, site } from "../../data/profile";
import { projects } from "../../data/projects";
import { ProjectDownloads, Sources } from "../../components/Projects";
export const metadata = {
  title: "Archive | " + name,
  alternates: site ? { canonical: "/archive" } : undefined,
};
export default function Archive() {
  return (
    <main id="content">
      <div data-reveal="">
        <h1 className="big-heading">Archive</h1>
        <p className="subtitle">A list of projects I’ve worked on</p>
      </div>
      <div className="TableContainer">
        <table>
          <thead>
            <tr>
              <th>Year</th>
              <th>Title</th>
              <th className="hide-on-mobile">Built with</th>
              <th>Link</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p, i) => (
              <tr key={p.id} data-reveal={10 * i}>
                <td className="overline year">{p.year}</td>
                <td className="title">
                  {p.title}
                  <ProjectDownloads p={p} />
                </td>
                <td className="tech hide-on-mobile">
                  {p.technologies.map((t, j) => (
                    <span key={t}>
                      {j > 0 && <span className="separator">·</span>}
                      {t}
                    </span>
                  ))}
                </td>
                <td className="links">
                  <Sources p={p} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
