import { ArrowDown, Logo } from "./Icons.jsx";

export default function Header() {
  return (
    <header className="header">
      <a className="brand" href="#top" aria-label="Aharika Caterers home">
        <Logo />
        <span className="brand-text">
          <span className="brand-name">Aharika</span>
          <span className="brand-sub">Caterers</span>
        </span>
      </a>
      <a className="btn btn-pill" href="#menus">
        Menu &amp; pricing <ArrowDown />
      </a>
    </header>
  );
}
