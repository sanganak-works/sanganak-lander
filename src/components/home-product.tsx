export const SARAS_URL = "https://sarasgmat.com";

// The first thing below the hero: what Sanganak has shipped, then who runs it.
export function HomeProduct() {
  return (
    <div className="home-sheet">
      <section className="home-product" aria-labelledby="product-heading">
        <p className="section-label">02 / LIVE PRODUCT</p>
        <h2 id="product-heading">Saras</h2>
        <p>
          An AI GMAT coach that students chat with on WhatsApp. It plans their prep
          around the week they actually have and checks in every day until test day.
        </p>
        <div className="product-meta">
          <span>LIVE SINCE OCTOBER 2026</span>
          <a className="text-link" href={SARAS_URL}>
            sarasgmat.com →
          </a>
        </div>
      </section>

      <section className="home-team" aria-labelledby="team-heading">
        <h2 id="team-heading" className="section-label">
          03 / WHO&apos;S BEHIND IT
        </h2>
        <p>
          Sanganak is run by Samyak Sahu, founder and director, who was a technical
          program manager at Atlassian. A small remote team works with him on
          engineering and growth.
        </p>
      </section>
    </div>
  );
}
