import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const items = [
  { label: "Work", id: "work" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const onHome = pathname === "/";

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="topbar">
      <div className="topbar-inner wrap">
        <Link to="/" className="logo font-display" onClick={() => onHome && window.scrollTo(0, 0)}>
          Vanessa.
        </Link>

        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav id="site-menu" className={`topnav${open ? " is-open" : ""}`} aria-label="Main">
          {items.map((it) => (
            <a key={it.id} href={onHome ? `#${it.id}` : `/#${it.id}`} onClick={() => setOpen(false)}>
              {it.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
