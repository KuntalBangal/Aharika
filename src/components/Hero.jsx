import { BUSINESS, SERVICES, WHATSAPP_URL } from "../data.js";
import { ArrowUpRight, Check, Sparkle } from "./Icons.jsx";
import heroFood from "../assets/hero-food.jpg";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="badge">
          <Sparkle size={9} /> Catering for all events
        </p>
        <h1 className="hero-title">
          Good food brings <em>people together.</em>
        </h1>
        <p className="hero-tagline">{BUSINESS.tagline.replaceAll(" · ", " · ")}</p>

        <div className="cta-row">
          <a className="btn btn-primary" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
            <span className="cta-long">Get a WhatsApp quote</span>
            <span className="cta-short">WhatsApp us</span>
            <ArrowUpRight />
          </a>
          <a className="btn btn-outline" href={`tel:${BUSINESS.phoneNumber}`}>
            Call {BUSINESS.phoneDisplay}
          </a>
        </div>

        <p className="contact-line">WhatsApp: {BUSINESS.whatsappDisplay}</p>
        <p className="location">{BUSINESS.location}</p>

        <div className="services">
          <p className="services-title">Our services</p>
          <ul>
            {SERVICES.map((s) => (
              <li key={s}>
                <Check /> {s}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <figure className="hero-figure">
        <div className="arch">
          <img src={heroFood} alt="Bengali curries served in copper bowls at a catered event" />
          <span className="sparkle sparkle-tl"><Sparkle size={16} /></span>
          <span className="sparkle sparkle-tr"><Sparkle size={12} /></span>
        </div>
        <figcaption>
          <Sparkle size={9} /> <em>Your satisfaction is our priority.</em>
        </figcaption>
      </figure>
    </section>
  );
}
