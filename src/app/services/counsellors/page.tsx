import type { Metadata } from "next";
import Link from "next/link";
import editorial from "@/components/editorial/editorial.module.css";
import styles from "@/components/services/counsellors.module.css";
import { Nav } from "@/components/nav";
import {
  BOOKING_URL,
  CONTACT_EMAIL,
  ONE_PAGER_PATH,
  counsellorsContent as copy,
} from "./content";

// Copy lives in ./content.ts. This file only lays it out.

export const metadata: Metadata = {
  title: copy.meta.title,
  description: copy.meta.description,
};

const cardTones = [styles.tealCard, styles.orangeCard, styles.paperCard];

export default function CounsellorsPage() {
  const { hero, pilot, cta } = copy;

  return (
    <>
      <Nav />
      <main className={`${editorial.editorialPage} ${styles.page}`} id="main-content">
        <section className={styles.hero} aria-labelledby="counsellors-title">
          <p className={styles.label}>
            <Link className={styles.crumb} href="/services">
              SERVICES
            </Link>{" "}
            / {hero.eyebrow}
          </p>
          <h1 id="counsellors-title" className={styles.title}>
            {hero.headline}
          </h1>
          <div className={styles.heroAside}>
            <p className={styles.lead}>{hero.lead}</p>
            <p className={styles.shift}>{hero.shift}</p>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="offers-title">
          <h2 id="offers-title" className={styles.blockTitle}>
            {copy.offersHeading}
          </h2>
          <ul className={styles.offers}>
            {copy.offers.map((offer, index) => (
              <li key={offer.title} className={`${styles.card} ${cardTones[index]}`}>
                <h3>{offer.title}</h3>
                <p>{offer.body}</p>
                <ul className={styles.points}>
                  {offer.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {"link" in offer ? (
                  <a
                    className={styles.cardLink}
                    href={offer.link.href}
                    target="_blank"
                    rel="noopener"
                  >
                    {offer.link.label}
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </section>

        <div className={`${styles.section} ${styles.split}`}>
          <section className={styles.block} aria-labelledby="steps-title">
            <div className={styles.blockHead}>
              <h2 id="steps-title" className={styles.blockTitle}>
                {copy.stepsHeading}
              </h2>
              <p className={styles.blockMeta}>{copy.stepsMeta}</p>
            </div>
            <ol className={styles.steps}>
              {copy.steps.map((step) => (
                <li key={step.number}>
                  <span className={styles.stepNumber}>{step.number}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.block} aria-labelledby="rules-title">
            <h2 id="rules-title" className={styles.blockTitle}>
              {copy.rulesHeading}
            </h2>
            <ul className={styles.rules}>
              {copy.rules.map((rule) => (
                <li key={rule.title}>
                  <strong>{rule.title}</strong> {rule.body}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className={styles.section}>
          <section className={styles.pilot} aria-labelledby="pilot-title">
            <h2 id="pilot-title" className={styles.pilotTitle}>
              <span className={styles.pilotPrefix}>{pilot.headingPrefix}</span>{" "}
              {pilot.heading}
            </h2>
            <div className={styles.pilotBody}>
              <p>{pilot.body}</p>
              <p className={styles.pilotMeasures}>{pilot.measures}</p>
              <p className={styles.pilotClosing}>{pilot.closing}</p>
            </div>
          </section>
        </div>

        <section className={styles.cta} aria-labelledby="cta-title">
          <div className={styles.ctaCopy}>
            <h2 id="cta-title" className={styles.ctaTitle}>
              {cta.heading}
            </h2>
            <p>{cta.body}</p>
            <Link className={styles.onePagerLink} href={ONE_PAGER_PATH}>
              {cta.onePager}
              <span aria-hidden="true"> →</span>
            </Link>
          </div>
          <div className={styles.ctaActions}>
            <a className={styles.button} href={BOOKING_URL}>
              {cta.button}
            </a>
            <p>{cta.emailLabel}</p>
            <a className={styles.ctaEmail} href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
