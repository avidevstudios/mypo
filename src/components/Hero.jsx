import { profile } from "../data/content";
import Arrow from "./Arrow";

export default function Hero() {
  return (
    <section id="top" className="hero wrap">
      <p className="eyebrow">{profile.label}</p>

      <h1 className="hero-title font-display">
        {profile.headline[0]}
        <br />
        {profile.headline[1]}
      </h1>

      <p className="hero-intro">{profile.intro}</p>

      <div className="hero-actions">
        <a href="#work" className="btn btn-gold">
          View projects <Arrow />
        </a>
        <a href={profile.resumeUrl} download className="btn btn-outline">
          Download résumé <Arrow dir="down" />
        </a>
      </div>

      <ul className="hero-links">
        {profile.socials.map((s) => (
          <li key={s.label}>
            <a
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
            >
              {s.label} <Arrow />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
