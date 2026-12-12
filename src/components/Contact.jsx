import { profile } from "../data/content";

export default function Contact() {
  return (
    <section id="contact" className="contact wrap">
      <p className="eyebrow">Contact</p>
      <h2 className="contact-title font-display">Have something in mind?</h2>
      <a className="contact-link font-display" href={`mailto:${profile.email}`}>
        Let's talk <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
