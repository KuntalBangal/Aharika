export default function MenuCard({ menu, index }) {
  return (
    <article className="menu-card">
      <header>
        <span className="menu-category">{menu.category}</span>
        <span className="menu-index" aria-hidden="true">
          {String(index).padStart(2, "0")}
        </span>
      </header>
      <h3>{menu.title}</h3>
      <ul>
        {menu.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <footer>
        <strong>Quote on request</strong>
        <span>Per-guest pricing</span>
      </footer>
    </article>
  );
}
