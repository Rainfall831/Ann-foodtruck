import Link from "next/link";
import { contact } from "@/data";

export function Hero() {
  return (
    <section className="hero">
      <div className="coastal-motion" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="hero-inner">
        <div className="flagline">
          <i aria-hidden="true" />
          <svg
            className="jamaican-flag"
            viewBox="0 0 60 30"
            width="28"
            height="14"
            aria-hidden="true"
            focusable="false"
          >
            <path fill="#007A3D" d="M0 0h60v30H0z" />
            <path fill="#111111" d="M0 0l30 15L0 30zm60 0L30 15l30 15z" />
            <path
              fill="#FFCC00"
              d="M0 0l5 0 25 12.5L55 0h5v3.2L34.5 15 60 26.8V30h-5L30 17.5 5 30H0v-3.2L25.5 15 0 3.2z"
            />
          </svg>
          JAMAICAN FOOD TRUCK
          <i aria-hidden="true" />
        </div>
        <h1 className="hero-title">
          <span className="hero-title-caribbean">Caribbean</span>
          <span className="hero-title-dreamz">Dreamz</span>
        </h1>
        <h2>We Cater for All Occasions</h2>
        <p>Jerk chicken, curry goat, oxtail, and more.</p>
        <div className="hero-actions">
          <a className="button hero-call" href={contact.phoneHref}>
            <span aria-hidden="true">☎</span> {contact.phone}
          </a>
          <Link className="button hero-menu" href="/menu">
            View Menu
          </Link>
        </div>
      </div>
    </section>
  );
}
