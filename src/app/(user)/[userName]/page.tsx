import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import styles from "./profile.module.css";
import { User } from "@/types/user";
import { cacheLife } from "next/cache";
import { PostsResponse, UserDetailsResponse } from "@/types/api";
import { Suspense } from "react";
import PageLoader from "@/components/pageLoader/PageLoader";
import { Post } from "@/types/post";
import { notFound } from "next/navigation";

interface UserProfilePageProps {
  params: Promise<{ userName: string }>;
}

interface UserProfileContentProps {
  params: Promise<{ userName: string }>;
}

// const badges = [
//   { icon: "✦", title: "Early voice", detail: "Joined the community" },
//   { icon: "↗", title: "Thought leader", detail: "10 stories published" },
//   { icon: "◎", title: "Curious mind", detail: "Writes across 3 topics" },
// ];

const skills = [
  "Frontend development",
  "Design systems",
  "Technical writing",
  "Accessibility",
];
const learning = ["AI product design", "Motion design", "Rust"];
const availableFor = ["Freelance projects", "Mentoring", "Speaking"];

const getData = async (userName: string): Promise<User> => {
  "use cache";
  cacheLife("hours");
  const resp = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/user/${userName}`,
  );
  if (!resp.ok) {
    if (resp.status === 400) {
      return notFound();
    } else {
      throw new Error("Failed");
    }
  }
  const data: UserDetailsResponse = await resp.json();

  return data.user;
};

const getPosts = async (
  page: number,
  userName: string,
): Promise<{ posts: Post[]; totalPages: number }> => {
  const resp = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/posts?page=${page}&userName=${userName}`,
  );
  if (!resp.ok) {
    throw new Error("Failed");
  }
  const data: PostsResponse = await resp.json();

  return { posts: data.posts, totalPages: data.totalPages };
};
const UserProfileContent = async ({ params }: UserProfileContentProps) => {
  const { userName } = await params;
  const user = await getData(userName);

  const { posts } = await getPosts(1, userName);

  return (
    <main className={styles.page}>
      <section
        className={styles.profile_card}
        aria-label={`${userName}'s profile`}
      >
        <div className={styles.banner}>
          <Image
            src="/p1.jpeg"
            alt="Coastal landscape profile banner"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1280px"
            className={styles.banner_image}
          />
          <div className={styles.banner_shade} />
        </div>

        <div className={styles.identity}>
          <div className={styles.avatar_wrap}>
            <Image
              src={user.image || "/avatar-placeholder.jpg"}
              alt={`${userName} profile photo`}
              width={132}
              height={132}
              className={styles.avatar}
            />
            {/* <span className={styles.online_dot} aria-label="Active member" /> */}
          </div>
          <div className={styles.identity_main}>
            <p className={styles.handle}>@{user.userName}</p>
            <h1 className={styles.name}>{user.name}</h1>
            <p className={styles.bio}>
              Developer and writer exploring the space where thoughtful design,
              useful technology, and everyday life meet.
            </p>
            <div className={styles.details}>
              <span>
                <span aria-hidden="true">⌖</span> Bengaluru, India
              </span>
              <span>
                <span aria-hidden="true">◷</span> Joined March 2023
              </span>
              <a href="https://alexmorgan.dev" target="_blank" rel="noreferrer">
                <span aria-hidden="true">↗</span> alexmorgan.dev
              </a>
            </div>
          </div>
          <div className={styles.profile_actions}>
            <Link href="/settings" className={styles.edit_button}>
              <span aria-hidden="true">✎</span> Edit profile
            </Link>
          </div>
        </div>

        <div className={styles.stats} aria-label="Profile statistics">
          <div>
            <strong>{posts.length}</strong>
            <span>Stories</span>
          </div>
          <div>
            <strong>1.2k</strong>
            <span>Readers</span>
          </div>
          <div>
            <strong>8</strong>
            <span>Topics explored</span>
          </div>
        </div>
      </section>
      <section className={`${styles.content_card} ${styles.mobile_bio}`} aria-labelledby="about-title">
        <div className={styles.section_heading}>
          <div>
            <span className={styles.section_kicker}>A QUICK INTRO</span>
            <h2 id="about-title">A bit about me</h2>
          </div>
          <span className={styles.about_mark} aria-hidden="true">
            ✳
          </span>
        </div>
        <p className={styles.about_text}>
          I love making complex things feel simple. By day, I build digital
          products with kind, curious teams; by night, I write about the
          details, lessons, and ideas I can&apos;t stop thinking about. Always
          happy to meet people who care about making the web a more welcoming
          place.
        </p>
      </section>
      {/* <section className={styles.badges_section} aria-labelledby="badges-title">
        <div className={styles.section_heading}>
          <div>
            <span className={styles.section_kicker}>MILESTONES</span>
            <h2 id="badges-title">Community badges</h2>
          </div>
          <span className={styles.heading_note}>Earned along the way</span>
        </div>
        <div className={styles.badges}>
          {badges.map((badge) => (
            <div className={styles.badge} key={badge.title}>
              <span className={styles.badge_icon} aria-hidden="true">
                {badge.icon}
              </span>
              <span className={styles.badge_copy}>
                <strong>{badge.title}</strong>
                <small>{badge.detail}</small>
              </span>
              <span className={styles.badge_check} aria-label="Earned">
                ✓
              </span>
            </div>
          ))}
        </div>
      </section> */}

      <div className={styles.profile_grid}>
        <div className={styles.sidebar} aria-label="Profile details">
          <section
            className={styles.content_card}
            aria-labelledby="skills-title"
          >
            <span className={styles.section_kicker}>WHAT I BRING</span>
            <h2 className={styles.side_title} id="skills-title">
              Skills &amp; craft
            </h2>
            <div className={styles.chips}>
              {skills.map((skill) => (
                <span className={styles.skill_chip} key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <section
            className={styles.learning_card}
            aria-labelledby="learning-title"
          >
            <span className={styles.section_kicker}>ALWAYS A STUDENT</span>
            <h2 className={styles.side_title} id="learning-title">
              Currently learning
            </h2>
            <div className={styles.chips}>
              {learning.map((item) => (
                <span className={styles.learning_chip} key={item}>
                  {item}
                </span>
              ))}
            </div>
          </section>

          <section
            className={styles.content_card}
            aria-labelledby="available-title"
          >
            <span className={styles.section_kicker}>
              LET&apos;S MAKE SOMETHING
            </span>
            <h2 className={styles.side_title} id="available-title">
              Available for
            </h2>
            <ul className={styles.availability}>
              {availableFor.map((item) => (
                <li key={item}>
                  <span aria-hidden="true">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <a
              className={styles.contact_link}
              href="mailto:hello@alexmorgan.dev"
            >
              Say hello <span aria-hidden="true">↗</span>
            </a>
          </section>
        </div>

        <div className={styles.main_column}>
          <section
          className={`${styles.content_card} ${styles.desktop_bio}`}
            aria-labelledby="about-title"
          >
            <div className={styles.section_heading}>
              <div>
                <span className={styles.section_kicker}>A QUICK INTRO</span>
                <h2 id="about-title">A bit about me</h2>
              </div>
              <span className={styles.about_mark} aria-hidden="true">
                ✳
              </span>
            </div>
            <p className={styles.about_text}>
              I love making complex things feel simple. By day, I build digital
              products with kind, curious teams; by night, I write about the
              details, lessons, and ideas I can&apos;t stop thinking about.
              Always happy to meet people who care about making the web a more
              welcoming place.
            </p>
          </section>

          <section
            className={styles.stories_section}
            aria-labelledby="stories-title"
          >
            {/* <div className={styles.section_heading}>
              <div><span className={styles.section_kicker}>FROM THE NOTEBOOK</span><h2 id="stories-title">Published stories</h2></div>
              <Link href="/blog" className={styles.all_stories}>Explore all <span aria-hidden="true">↗</span></Link>
            </div> */}
            {posts.length ? (
              <div className={styles.stories}>
                {posts.map((post) => (
                  <Link
                    href={`/blog/${post.slug}`}
                    className={styles.story}
                    key={post.id}
                  >
                    <div className={styles.story_copy}>
                      <span className={styles.story_category}>
                        {post.category.title}
                      </span>
                      <h3>{post.title}</h3>
                      <div className={styles.story_meta}>
                        <span>{formatDate(post.createdAt)}</span>
                        <span>{post.views.toLocaleString()} reads</span>
                      </div>
                    </div>
                    <div className={styles.story_image}>
                      <Image
                        src={post.img || "/p1.jpeg"}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 100vw, 220px"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className={styles.empty_stories}>
                <span className={styles.empty_icon} aria-hidden="true">
                  ✎
                </span>
                <h3>The next story is waiting to be written.</h3>
                <p>Published posts by {userName} will appear here.</p>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
};

const UserProfilePage = ({ params }: UserProfilePageProps) => {
  return (
    <Suspense fallback={<PageLoader />}>
      <div className={styles.container}>
        <UserProfileContent params={params} />
      </div>
    </Suspense>
  );
};

export default UserProfilePage;
