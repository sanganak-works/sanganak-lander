import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "@/components/services/one-pager.module.css";
import { PrintButton } from "@/components/services/print-button";
import { OWNER_EMAIL, OWNER_MAILTO, counsellorsContent as copy } from "../content";

// The web copy of the counselling leave-behind: one A4 sheet on continuous
// feed paper. Copy lives in ../content.ts and is shared with the counsellors
// page, so the two never drift.

export const metadata: Metadata = {
  title: copy.onePager.title,
  description: copy.onePager.description,
};

const cardTones = [styles.teal, styles.orange, styles.beige];

export default function CounsellorsOnePager() {
  const sheet = copy.onePager;

  return (
    <main className={styles.page} id="main-content" data-print-sheet>
      <div className={styles.toolbar}>
        <Link className={styles.toolbarLink} href="/services/counsellors">
          {sheet.back}
        </Link>
        <PrintButton className={styles.toolbarButton}>{sheet.print}</PrintButton>
      </div>

      <article className={styles.paper} aria-labelledby="one-pager-title">
        <div className={`${styles.feed} ${styles.feedLeft}`} aria-hidden="true" />
        <div className={`${styles.feed} ${styles.feedRight}`} aria-hidden="true" />

        <div className={styles.sheet}>
          <p className={styles.meta}>
            <span>{sheet.metaLeft}</span>
            <span>{sheet.metaRight}</span>
          </p>

          <header className={styles.hero}>
            <div className={styles.badge} aria-hidden="true">
              <div>
                <Image src="/brand/computer-logo-crop.svg" alt="" width={70} height={60} />
              </div>
            </div>
            <div>
              <h1 id="one-pager-title">{copy.hero.headline}</h1>
              <p className={styles.kicker}>{sheet.kicker}</p>
            </div>
          </header>

          <p className={styles.lede}>
            {sheet.lede} <b>{sheet.ledeStrong}</b>
          </p>

          <p className={styles.greenbar}>
            <b>{sheet.shiftLabel}</b> {copy.hero.shift}
          </p>

          <h2 className={styles.label}>{copy.offersHeading}</h2>
          <div className={styles.offers}>
            {copy.offers.map((offer, index) => (
              <section key={offer.title} className={`${styles.card} ${cardTones[index]}`}>
                <h3>{offer.title}</h3>
                <p>{offer.body}</p>
                <ul>
                  {offer.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p className={styles.fits}>{offer.tag}</p>
              </section>
            ))}
          </div>

          <div className={styles.two}>
            <section>
              <h2 className={styles.label}>{sheet.howLabel}</h2>
              <ol className={styles.steps}>
                {copy.steps.map((step) => (
                  <li key={step.number}>
                    <span className={styles.n}>{step.number}</span>
                    <div>
                      <b>{step.title}</b>
                      <span>{step.body}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
            <section>
              <h2 className={styles.label}>{copy.rulesHeading}</h2>
              <ul className={styles.rules}>
                {copy.rules.map((rule) => (
                  <li key={rule.title}>
                    <b>{rule.title}</b> {rule.body}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className={styles.pilot} aria-labelledby="one-pager-pilot">
            <div>
              <h3 id="one-pager-pilot">First pilot: {copy.pilot.heading.toLowerCase()}</h3>
              <p>{copy.pilot.body}</p>
              <p className={styles.m}>{copy.pilot.measures}</p>
              <p className={styles.go}>{copy.pilot.closing}</p>
            </div>
            <a className={styles.cta} href={OWNER_MAILTO}>
              <span className={styles.ctaLabel}>{sheet.ctaLabel}</span>
              <span className={styles.ctaText}>
                {sheet.ctaText}
                <span aria-hidden="true"> →</span>
              </span>
              <span className={styles.ctaEmail}>{OWNER_EMAIL}</span>
            </a>
          </section>

          <footer className={styles.footer}>
            <div className={styles.tear} />
            <p className={styles.foot}>
              <span>
                <b>{sheet.footName}</b> · {sheet.footRole} · {OWNER_EMAIL}
              </span>
              <span>
                <b>{sheet.footSite}</b> · {sheet.footProduct}
              </span>
            </p>
          </footer>
        </div>
      </article>
    </main>
  );
}
