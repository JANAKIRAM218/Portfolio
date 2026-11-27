import Link from "next/link";
import { ArrowIcon } from "@/components/SiteShell";
import { featuredProjects } from "@/lib/portfolio-data";

export const metadata = {
  title: "Project Archive — Ram",
  description: "An archive of selected digital projects and experiments.",
};

export default function ArchivePage() {
  return (
    <main className="archive-container">
      <a className="skip-link" href="#archive-content">Skip to project archive</a>
      <header className="archive-header">
        <Link className="archive-back" href="/">
          <ArrowIcon />
          <span>Ram</span>
        </Link>
        <h1 id="archive-content" tabIndex={-1}>All Projects</h1>
      </header>
      <div className="archive-table-wrap">
        <table className="archive-table">
          <thead>
            <tr>
              <th scope="col">Project</th>
              <th className="archive-extra" scope="col">Built with</th>
              <th className="archive-extra" scope="col">GitHub</th>
              <th className="archive-extra" scope="col">Live Demo</th>
            </tr>
          </thead>
          <tbody>
            {featuredProjects.map((project) => (
              <tr key={project.name}>
                <th scope="row">
                  <a className="archive-project-link" href={project.liveDemo} target="_blank" rel="noreferrer noopener">{project.name}<ArrowIcon /></a>
                </th>
                <td className="archive-extra">
                  <ul className="archive-technologies">
                    {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                  </ul>
                </td>
                <td className="archive-extra">
                  <a className="archive-domain" href={project.github} target="_blank" rel="noreferrer noopener">GitHub<ArrowIcon /></a>
                </td>
                <td className="archive-extra">
                  <a className="archive-domain" href={project.liveDemo} target="_blank" rel="noreferrer noopener">Live Demo<ArrowIcon /></a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <footer className="archive-footer">
        Independent design study inspired by{" "}
        <a href="https://brittanychiang.com/" target="_blank" rel="noreferrer noopener">Brittany Chiang</a>.
        Project artwork is original.
      </footer>
    </main>
  );
}
