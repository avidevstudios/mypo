import { Link } from "react-router-dom";
import { projects } from "../data/content";
import Arrow from "./Arrow";

function ProjectLinks({ project }) {
  return (
    <div className="card-links">
      {project.links?.map((l) => (
        <a key={l.href + l.label} href={l.href} target="_blank" rel="noreferrer">
          {l.label} <Arrow />
        </a>
      ))}
      <Link to={`/projects/${project.id}`} className="card-more">
        Details <Arrow dir="right" />
      </Link>
    </div>
  );
}

function Stack({ items, max }) {
  if (!items?.length) return null;
  const shown = max ? items.slice(0, max) : items;
  return <p className="card-stack">{shown.join(" · ")}</p>;
}

function ProjectCard({ project, index }) {
  const num = String(index + 1).padStart(2, "0");
  const featured = project.featured;
  return (
    <article id={project.id} className={`project-card${featured ? " is-featured" : ""}`}>
      <div className="card-text">
        <p className="card-label">
          {num} / {featured ? "Featured project" : "Project"}
        </p>
        <h3 className="card-title font-display">
          <Link to={`/projects/${project.id}`}>{project.title}</Link>
          {project.status && <span className="status-tag">{project.status}</span>}
        </h3>
        <p className={`card-line${project.status ? " is-full" : ""}`}>{project.summary}</p>
        <Stack items={project.stack} max={featured ? undefined : project.stackMax ?? 4} />
        {featured && project.metrics?.length > 0 && (
          <p className="featured-note">{project.metrics.join(". ")}.</p>
        )}
        <ProjectLinks project={project} />
      </div>
      {project.image && (
        <Link to={`/projects/${project.id}`} className="frame card-frame" tabIndex={-1}>
          <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" />
        </Link>
      )}
    </article>
  );
}

export default function Projects() {
  const ordered = [...projects.filter((p) => p.featured), ...projects.filter((p) => !p.featured)];
  return (
    <section id="work" className="work wrap">
      <h2 className="section-title font-display">Selected work</h2>

      <div className="card-list">
        {ordered.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
