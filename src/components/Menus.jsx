import { BUSINESS, MENUS, WHATSAPP_URL } from "../data.js";
import { ArrowUpRight } from "./Icons.jsx";
import MenuCard from "./MenuCard.jsx";

export default function Menus() {
  return (
    <section className="menus" id="menus">
      <div className="container">
        <p className="eyebrow">Sample menus</p>
        <h2 className="menus-title">Menus for every occasion</h2>
        <p className="menus-intro">
          Explore sample dishes for your event. Ask for a per-guest quote based on your menu,
          guest count and live counters.
        </p>

        <div className="menu-grid">
          {MENUS.map((menu, i) => (
            <MenuCard key={menu.id} menu={menu} index={i + 1} />
          ))}
        </div>

        <div className="custom-quote">
          <div>
            <h3>Request a custom quote</h3>
            <p>Share your event date, guest count and preferred dishes.</p>
          </div>
          <a className="btn btn-gold" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
            WhatsApp {BUSINESS.whatsappDisplay} <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
