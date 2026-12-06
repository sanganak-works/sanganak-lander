import Link from "next/link";
import styles from "./verticals.module.css";

// One entry per vertical page under /services. Add later verticals here and
// they sit beside counselling practices.
export const SERVICE_VERTICALS = [
  {
    label: "Counselling practices",
    detail: "Study-abroad and admissions counsellors",
    href: "/services/counsellors",
  },
] as const;

export function ServiceVerticals() {
  return (
    <nav className={styles.verticals} aria-labelledby="verticals-title">
      <h2 id="verticals-title" className={styles.title}>
        BY PRACTICE
      </h2>
      <ul className={styles.list}>
        {SERVICE_VERTICALS.map((vertical) => (
          <li key={vertical.href}>
            <Link className={styles.link} href={vertical.href}>
              <span className={styles.linkLabel}>
                {vertical.label}
                <span className={styles.arrow} aria-hidden="true">
                  →
                </span>
              </span>
              <span className={styles.linkDetail}>{vertical.detail}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
