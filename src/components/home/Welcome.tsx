import Link from "next/link";

export function Welcome({ text }: { text: string }) {
  return (
    <section className="welcome wrap" id="welcome">
      <div className="section-head">
        <div>
          <div className="eyebrow">WELCOME</div>
          <h2>Welcome to Caribbean Dreamz!</h2>
        </div>
        <span className="ornament" aria-hidden="true">
          ✦
        </span>
      </div>
      <div className="welcome-row">
        <div className="welcome-body">
          <p className="welcome-copy">{text}</p>
          <p>
            <Link className="button" href="/contact">
              Contact Us
            </Link>{" "}
            <Link className="email" href="/about">
              About Us
            </Link>
          </p>
        </div>
        <figure className="welcome-truck">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/food-truck.webp"
            width={480}
            height={270}
            alt="Caribbean Dreamz food truck"
          />
        </figure>
      </div>
    </section>
  );
}
