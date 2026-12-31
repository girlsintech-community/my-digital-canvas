import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { Link } from "react-router-dom";
import AccessibilityWidget from "@/components/AccessibilityWidget";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Work", "/#work"],
  ["Events", "/#featured-events"],
  ["Writing", "/content"],
  ["Life", "/diary"],
];

export function Sunburst() {
  return (
    <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true" className="sunburst">
      {Array.from({ length: 6 }, (_, i) => (
        <path
          key={i}
          d="M20 1v38"
          stroke="currentColor"
          strokeWidth="5"
          transform={`rotate(${30 * i} 20 20)`}
        />
      ))}
    </svg>
  );
}

export default function HomeHeader() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header ref={header} className="home-header">
      <div className="home-wrap flex items-center justify-between">
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          <Sunburst />
          Manik
        </Link>
        <div className="home-tools flex items-center gap-1">
          <AccessibilityWidget />
          <button
            aria-label={dark ? "Use light theme" : "Use dark theme"}
            onClick={() => {
              document.documentElement.classList.toggle("dark", !dark);
              setDark(!dark);
            }}
          >
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <Link to="/connect" className="home-button solid">
            Let’s talk <ArrowUpRight size={17} />
          </Link>
          <button
            ref={toggle}
            aria-label="Navigation menu"
            aria-expanded={open}
            aria-controls="home-links"
            className="menu-toggle"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav aria-label="Main" id="home-links" data-open={open}>
          {links.map(([name, path]) => (
            <Link key={path} to={path} onClick={() => setOpen(false)}>
              {name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
