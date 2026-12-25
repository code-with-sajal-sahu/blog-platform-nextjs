import styles from "./profileSettings.module.css";
import type { ReactNode } from "react";

const skills = [
  "Frontend development",
  "Design systems",
  "Technical writing",
  "Accessibility",
];
const learning = ["AI product design", "Motion design", "Rust"];
const availability = ["Freelance projects", "Mentoring", "Speaking"];

function Field({
  label,
  id,
  hint,
  children,
  className = "",
}: {
  label: string;
  id: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`${styles.field} ${className}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && <span className={styles.hint}>{hint}</span>}
    </div>
  );
}

function TagField({
  label,
  id,
  values,
  placeholder,
}: {
  label: string;
  id: string;
  values: string[];
  placeholder: string;
}) {
  return (
    <Field label={label} id={id} hint="Separate entries with a comma.">
      <div className={styles.tagInput}>
        <div className={styles.tags}>
          {values.map((value) => (
            <span className={styles.tag} key={value}>
              {value}
              <span aria-hidden="true" className="cursor-pointer">
                ×
              </span>
            </span>
          ))}
        </div>
        <input id={id} placeholder={placeholder} />
      </div>
    </Field>
  );
}

export default function ProfileSettings() {
  return (
    <form className={styles.form}>
      <section
        className={styles.section}
        aria-labelledby="profile-basics-title"
      >
        <div className={styles.sectionHeading}>
          <div>
            {/* <p className={styles.kicker}>MAKE IT YOURS</p> */}
            <h2 id="profile-basics-title">Profile details</h2>
            <p>Introduce yourself to the community.</p>
          </div>
        </div>

        <div className={styles.mediaGrid}>
          <div className={styles.coverUpload}>
            <div className={styles.coverPreview}>
              <span className={styles.coverPattern} aria-hidden="true">
                ✳
              </span>
              <span className={styles.coverLabel}>PROFILE COVER</span>
            </div>
            <div className={styles.uploadCopy}>
              <div>
                <strong>Cover image</strong>
                <span>Wide images work best · 1500 × 500</span>
              </div>
              <label className={styles.uploadButton} htmlFor="cover-image">
                Change cover
              </label>
              <input
                className={styles.fileInput}
                id="cover-image"
                type="file"
                accept="image/*"
              />
            </div>
          </div>
          <div className={styles.avatarUpload}>
            <div className={styles.avatar} aria-hidden="true">
              AM
            </div>
            <div className={styles.uploadCopy}>
              <div>
                <strong>Profile photo</strong>
                <span>JPG, PNG or WebP · up to 5 MB</span>
              </div>
              <label className={styles.uploadButton} htmlFor="profile-image">
                Upload
              </label>
              <input
                className={styles.fileInput}
                id="profile-image"
                type="file"
                accept="image/*"
              />
            </div>
          </div>
        </div>

        <div className={styles.fieldsGrid}>
          <Field label="Name" id="name">
            <input id="name" name="name" placeholder="Your name" />
          </Field>
          <Field
            label="Username"
            id="username"
            hint="Your profile URL: blogspace.com/alexmorgan"
          >
            <input id="username" name="username" placeholder="username" />
          </Field>
          <Field label="Location" id="location">
            <input id="location" name="location" placeholder="City, country" />
          </Field>
          <Field label="Website" id="website">
            <input
              id="website"
              name="website"
              placeholder="https://yourwebsite.com"
            />
          </Field>
          <Field label="Short bio" id="short-bio" className={styles.fullWidth}>
            <input
              id="short-bio"
              name="shortBio"
              maxLength={160}
              placeholder="A quick line about what you do. (160 characters max)"
            />
          </Field>
          <Field label="About you" id="long-bio" className={styles.fullWidth}>
            <textarea
              id="long-bio"
              name="bio"
              rows={5}
              placeholder="Share a little more about your work, interests, and what you care about."
            />
          </Field>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="interests-title">
        <div className={styles.sectionHeading}>
          <div>
            {/* <p className={styles.kicker}>YOUR STORY, YOUR WAY</p> */}
            <h2 id="interests-title">Interests &amp; availability</h2>
            <p>Help people find the topics and opportunities you care about.</p>
          </div>
        </div>
        <div className={styles.fieldsGrid}>
          <Field
            label="Currently learning"
            id="learning"
            className={styles.fullWidth}
          >
            <textarea
              id="learning"
              name="currentlyLearning"
              rows={3}
              placeholder="What are you learning?"
            />
          </Field>
          <TagField
            label="Skills & craft"
            id="skills"
            values={skills}
            placeholder="Add a skill…"
          />
          <TagField
            label="Available for"
            id="available-for"
            values={availability}
            placeholder="Add an opportunity…"
          />
        </div>
      </section>

      <div className={styles.formFooter}>
          <button className={styles.cancelButton} type="reset">
            Reset changes
          </button>
          <button className={styles.saveButton} type="button">
            Save changes
          </button>
      </div>
    </form>
  );
}
