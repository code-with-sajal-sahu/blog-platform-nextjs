import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "./settings.module.css";
import ProfileSettings from "./profile-settings/ProfileSettings";
import { Suspense } from "react";
import PageLoader from "@/components/pageLoader/PageLoader";

const tabs = [
  { label: "Profile", slug: "profile" },
  { label: "Notifications", slug: "notifications" },
  { label: "Account", slug: "account" },
] as const;

interface SettingsPageProps {
  params: Promise<{ tab?: string[] }>;
}
interface SettingsContentProps {
  params: Promise<{ tab?: string[] }>;
}

const SettingsContent = async ({ params }: SettingsContentProps) => {
  const { tab: segments } = await params;

  if (segments && segments.length !== 1) notFound();

  const activeTab = segments?.[0] ?? "profile";
  const currentTab = tabs.find((tab) => tab.slug === activeTab);
  if (!currentTab) notFound();

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <div>
          <p className={styles.eyebrow}>YOUR SPACE</p>
          <h1>Settings</h1>
          <p className={styles.intro}>Manage your profile and preferences.</p>
        </div>
      </header>

      <nav className={styles.tabs} aria-label="Settings sections">
        {tabs.map((tab) => (
          <Link
            className={`${styles.tab} ${currentTab.slug === tab.slug ? styles.activeTab : ""}`}
            href={
              tab.slug === "profile" ? "/settings" : `/settings/${tab.slug}`
            }
            aria-current={currentTab.slug === tab.slug ? "page" : undefined}
            key={tab.slug}
          >
            {tab.label}
          </Link>
        ))}
      </nav>

      {currentTab.slug === "profile" ? (
        <ProfileSettings />
      ) : (
        <section className={styles.comingSoon}>
          <span aria-hidden="true">✧</span>
          <h2>{currentTab.label} settings</h2>
          <p>This section is ready for its settings.</p>
        </section>
      )}
    </div>
  );
};

const SettingsPage = ({ params }: SettingsPageProps) => {
  return (
    <Suspense fallback={<PageLoader />}>
      <SettingsContent params={params} />
    </Suspense>
  );
};

export default SettingsPage;
