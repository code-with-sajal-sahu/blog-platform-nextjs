"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import styles from "./authLinks.module.css";
import Image from "next/image";

const AuthLinks = () => {
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const { data: session, status } = useSession();
  const isAuthenticated = status === "authenticated";
  useEffect(() => {
    document.body.classList.toggle("drawer-open", open);
    return () => document.body.classList.remove("drawer-open");
  }, [open]);

  useEffect(() => {
    if (!profileOpen) return;

    const closeOnOutsideClick = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setProfileOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setProfileOpen(false);
    };

    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [profileOpen]);

  const closeMobileMenu = () => setOpen(false);

  return (
    <>
      {isAuthenticated ? (
        <div className={styles.profile} ref={profileRef}>
          <button
            type="button"
            className={styles.avatarButton}
            aria-label="Open profile menu"
            aria-haspopup="menu"
            aria-expanded={profileOpen}
            onClick={() => setProfileOpen((isOpen) => !isOpen)}
          >
            {session?.user?.image ? (
              <Image
                src={session.user.image}
                alt=""
                className={styles.avatarImage}
                width={25}
                height={25}
              />
            ) : (
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className={styles.avatarIcon}
              >
                <path d="M12 12a4.25 4.25 0 1 0 0-8.5A4.25 4.25 0 0 0 12 12Zm0 2c-4.2 0-7.5 2.15-7.5 4.8V21h15v-2.2c0-2.65-3.3-4.8-7.5-4.8Z" />
              </svg>
            )}
          </button>
          {profileOpen && (
            <div className={styles.profileMenu} role="menu">
              <Link
                href={`/${session?.user?.userName}`}
                className={styles.userDetails}
                onClick={() => {
                  setProfileOpen(false);
                }}
              >
                <div>
                  <span className={styles.userName}>
                    {session?.user?.name || "User"}
                  </span>
                  <span className={styles.userEmail}>
                    {session?.user?.userName}
                  </span>
                </div>
              </Link>
              <div className={styles.menuDivider} />
              <Link
                href="/dashboard"
                role="menuitem"
                onClick={() => setProfileOpen(false)}
              >
                Dashboard
              </Link>
              <Link
                href="/write-blog"
                role="menuitem"
                onClick={() => setProfileOpen(false)}
              >
                Write Blog
              </Link>
              <Link
                href="/settings"
                role="menuitem"
                onClick={() => setProfileOpen(false)}
              >
                Settings
              </Link>
              <div className={styles.menuDivider} />
              <button
                type="button"
                role="menuitem"
                className={styles.logoutButton}
                onClick={() => signOut()}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      ) : (
        <Link href="/login" className={styles.link}>
          Login
        </Link>
      )}
      <button
        type="button"
        className={styles.burger}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        onClick={() => setOpen((isOpen) => !isOpen)}
      >
        <span className={styles.bar} />
        <span className={styles.bar} />
        <span className={styles.bar} />
      </button>
      {open && (
        <nav className={styles.mobileMenu} aria-label="Mobile navigation">
          <Link href="/" onClick={closeMobileMenu}>
            Home
          </Link>
          <Link href="/blog" onClick={closeMobileMenu}>
            Blogs
          </Link>
          <Link href="/about" onClick={closeMobileMenu}>
            About
          </Link>
          {!isAuthenticated && (
            <Link href="/login" onClick={closeMobileMenu}>
              Login
            </Link>
          )}
        </nav>
      )}
    </>
  );
};

export default AuthLinks;
