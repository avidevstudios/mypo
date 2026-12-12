import { profile } from "../data/content";
import Arrow from "./Arrow";

export default function Contact() {
  return (
    <section id="contact" className="contact wrap">
      <p className="eyebrow">Contact</p>
      <h2 className="contact-title font-display">Have something in mind?</h2>
      <a className="contact-link font-display" href={`mailto:${profile.email}`}>
        Let's talk <Arrow />
      </a>
    </section>
  );
}
