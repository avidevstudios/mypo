import { useParams, Link, Navigate } from "react-router-dom";
import { projects } from "../data/content";
import Arrow from "../components/Arrow";

/** A direct .mp4 plays in a video tag; YouTube and Vimeo links become their embed players. */
function ProjectVideo({ url, title }) {
  if (/\.mp4($|\?)/i.test(url)) {
    return <video className="detail-video" src={url} controls playsInline preload="metadata" />;
  }
  let embed = url;
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([\w-]{11})/);
  const vimeo = url.match(/vimeo\.com\/(\d+)/);
  if (yt) embed = `https://www.youtube-nocookie.com/embed/${yt[1]}`;
  else if (vimeo) embed = `https://player.vimeo.com/video/${vimeo[1]}`;
  return (
    <iframe
      className="detail-video"
      src={embed}
      title={`${title} video`}
      allow="autoplay; fullscreen; picture-in-picture"
      allowFullScreen
    />
  );
}

// Old project URLs that were renamed or replaced, so shared links still land somewhere.
const renamed = {
  "beryl-bitkorra": "bitkorra",
  "chat-app": "beryl",
  kanban: "prodlabby",
  booking: "prodlabby",
};

function List({ title, items }) {
  if (!items?.length) return null;
  return (
    <div className="detail-section">
      <h2 className="font-display">{title}</h2>
      <ul>
        {items.map((it) => (
          <li key={it}>{it}</li>
        ))}
      </ul>
    </div>
  );
}

export default function ProjectDetails() {
  const { id } = useParams();
  if (renamed[id]) return <Navigate to={`/projects/${renamed[id]}`} replace />;
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <main className="project-details wrap">
        <Link className="detail-back" to="/#work"><Arrow dir="left" /> All work</Link>
        <h1 className="detail-title font-display">No project at this address.</h1>
        <p className="detail-summary">
          The link may point to a project I've removed or renamed. Every current project is listed
          under Work.
        </p>
      </main>
    );
  }

  return (
    <main className="project-details wrap">
      <Link className="detail-back" to="/#work"><Arrow dir="left" /> All work</Link>

      <h1 className="detail-title font-display">
        {project.title}
        {project.status && <span className="status-tag">{project.status}</span>}
      </h1>
      <p className="detail-summary">{project.description}</p>
      <p className="card-stack">{(project.detailStack ?? project.stack).join(" · ")}</p>

      {project.links?.length > 0 && (
        <div className="detail-actions">
          {project.links.map((l, i) => (
            <a
              key={l.href + l.label}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className={`btn ${i === 0 ? "btn-gold" : "btn-outline"}`}
            >
              {l.label} <Arrow />
            </a>
          ))}
        </div>
      )}

      {project.image && (
        <div className="frame detail-frame">
          <img src={project.image} alt={`${project.title} screenshot`} />
        </div>
      )}

      {project.metrics?.length > 0 && (
        <ul className="detail-metrics">
          {project.metrics.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      )}

      {project.overview && (
        <div className="detail-section">
          <h2 className="font-display">Overview</h2>
          <p>{project.overview}</p>
        </div>
      )}

      {project.video && (
        <div className="detail-section">
          <h2 className="font-display">Video</h2>
          <ProjectVideo url={project.video} title={project.title} />
        </div>
      )}

      <List title={project.featuresTitle || "What it does"} items={project.features} />
      <List title="How it's built" items={project.built} />

      {project.gallery?.length > 0 && (
        <div className="detail-section">
          <h2 className="font-display">Screens</h2>
          <div className={`detail-gallery${project.phoneGallery ? " is-phone" : ""}`}>
            {project.gallery.map((src) => (
              <div key={src} className="frame">
                <img src={src} alt={`${project.title} screen`} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      )}

      <List title="Challenges" items={project.challenges} />
      <List title="What I learned" items={project.learned} />
    </main>
  );
}
