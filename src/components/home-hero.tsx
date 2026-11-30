import Image from "next/image";
import Link from "next/link";

export function HomeHero() {
  return (
    <section className="home-hero" aria-labelledby="home-heading">
      <div className="hero-copy">
        <div className="hero-copy-top">
          <h1
            id="home-heading"
            aria-label="Frontier technology, for the rest of the world."
          >
            Frontier technology,
            <br />
            for the rest of
            <br />
            the{" "}
            <Link className="hero-manifesto-link" href="/manifesto">
              world
            </Link>
            .
          </h1>
          <p>
            We build outcome-oriented AI agents for those outside the tech bubble
          </p>
        </div>

        <div className="hero-product">
          <p>We build products for education. Saras is the first.</p>
          <a
            className="hero-product-link"
            href="https://sarasgmat.com"
            target="_blank"
            rel="noopener"
          >
            <span className="hero-product-label">
              Saras, an AI GMAT coach on WhatsApp
            </span>
            {/* No whitespace before the arrow, so it never wraps alone. */}
            <span className="hero-product-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="computer-card">
          <Image
            className="computer-art"
            src="/brand/logo-crop.png"
            alt="Sanganak mascot"
            width={512}
            height={512}
            priority
          />
        </div>
        <div className="computer-caption" aria-label="Computer artwork caption">
          <span>COMPUTE / CULTURE</span>
          <span>sanganak.ai</span>
        </div>
      </div>
    </section>
  );
}
