import { profile } from "../data/content";

export default function About() {
  return (
    <section id="about" className="about wrap">
      <p className="eyebrow">About</p>
      <p className="about-text font-display">
        I'm Vanessa, a software engineer and the founder of{" "}
        <a href={profile.studioUrl} target="_blank" rel="noreferrer">
          Avidevstudios
        </a>
        . I build full-stack products end to end, from design to deployment, and I teach web
        development. I care about software that is simple to use, secure and built to last.
      </p>
    </section>
  );
}
