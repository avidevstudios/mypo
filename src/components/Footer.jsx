import { profile } from "../data/content";

function toRoman(num) {
  const map = [
    [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"],
    [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
  ];
  let result = "";
  let n = num;
  for (const [value, symbol] of map) {
    while (n >= value) {
      result += symbol;
      n -= value;
    }
  }
  return result;
}

export default function Footer() {
  const year = toRoman(new Date().getFullYear());
  return (
    <footer className="site-footer wrap">
      <p className="footer-copy font-display">
        &copy; <span className="footer-year">{year}</span> &middot; Vanessa.
      </p>
      <ul className="footer-links">
        {profile.footerLinks.map((l) => (
          <li key={l.label}>
            <a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
