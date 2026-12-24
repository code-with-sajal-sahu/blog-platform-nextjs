import Link from "next/link";
import type { Metadata } from "next";
import "./globals.css";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "404 - Page Not Found | CodersBlog",
  description: "The page you are looking for could not be found.",
};

export default function GlobalNotFound() {
  return (
    <div className={styles.container}>
      <div className={styles.artwork} aria-hidden="true">
        <span className={styles.orbit} />
        <span className={styles.errorCode}>404</span>
        <span className={styles.lostLabel}>PAGE NOT FOUND</span>
        <span className={styles.sparkle}>✳</span>
        <span className={styles.smallDot} />
      </div>

      <div className={styles.message}>
        <p className={styles.eyebrow}>Looks like this page wandered off</p>
        <h1>We can’t find that page.</h1>
        <p className={styles.description}>
          The link may be out of date, or the page may have moved. Let’s get you
          back to something worth reading.
        </p>
        <div className={styles.actions}>
          <Link className={styles.primaryAction} href="/">
            Back to home <span aria-hidden="true">→</span>
          </Link>
          <Link className={styles.secondaryAction} href="/blog">
            Browse the blog
          </Link>
        </div>
      </div>
    </div>
  );
}
