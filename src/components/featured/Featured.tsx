import Image from "next/image";
import Link from "next/link";
import styles from "./featured.module.css";

const Featured = () => {
  return (
    <section className={styles.container} aria-labelledby="featured-title">
      <div className={styles.intro}>
        <p className={styles.eyebrow}>
          <span className={styles.eyebrow_dot} aria-hidden="true" />
          A community of curious minds
        </p>
        <h1 className={styles.title} id="featured-title">
          Stories make the world <span className={styles.title_accent}>feel closer.</span>
        </h1>
        <p className={styles.description}>
          Discover fresh perspectives, thoughtful ideas, and useful reads from
          writers across every walk of life.
        </p>
        <div className={styles.actions}>
          <Link href="/blog" className={styles.primary_action}>
            Explore stories <span aria-hidden="true">↗</span>
          </Link>
          <Link href="/write-blog" className={styles.secondary_action}>
            Share your story <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className={styles.note}>
          <span className={styles.note_rule} aria-hidden="true" />
          Read widely. Think freely. Join the conversation.
        </div>
      </div>

      <Link href="/blog" className={styles.visual} aria-label="Explore stories from around the world">
        <Image
          src="/p1.jpeg"
          alt="A colorful seaside village along the Mediterranean coast"
          fill
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 45vw, 650px"
          className={styles.image}
        />
        <div className={styles.image_wash} aria-hidden="true" />
        <span className={styles.image_label}>
          <span className={styles.label_dot} aria-hidden="true" />
          Perspectives from everywhere
        </span>
        <div className={styles.image_caption}>
          <span className={styles.caption_kicker}>A wider point of view</span>
          <span className={styles.caption_title}>There&apos;s always more to the story.</span>
          <span className={styles.caption_link}>Find your next read <span aria-hidden="true">↗</span></span>
        </div>
        <span className={styles.image_index} aria-hidden="true">01 — 06</span>
      </Link>
    </section>
  );
};

export default Featured;
