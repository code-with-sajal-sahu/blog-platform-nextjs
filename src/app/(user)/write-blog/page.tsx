"use client";

import { useEffect, useState } from "react";
import type { SyntheticEvent } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import PageLoader from "@/components/pageLoader/PageLoader";
import ContentEditor from "@/components/mdxEditor/ContentEditor";
import styles from "./writeBlog.module.css";

interface CategoryOption {
  id: string;
  slug: string;
  title: string;
}

const fetchCategories = async (): Promise<CategoryOption[]> => {
  const response = await fetch("/api/categories");
  if (!response.ok){
    throw new Error("Could not load categories. Please try again.");
  }
  const data: { categories: CategoryOption[] } = await response.json();
  return data.categories;
};

const WriteBlogPage = () => {
  const { status } = useSession();
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("");
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [bannerPreview, setBannerPreview] = useState("");
  const [bannerError, setBannerError] = useState("");
  const [publishError, setPublishError] = useState("");
  const [isPublishing, setIsPublishing] = useState(false);
  const {
    data: categoryOptions = [],
    isPending: isCategoriesPending,
    isError: isCategoriesError,
    error: categoriesError,
    refetch: refetchCategories,
  } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
    staleTime: 60_000,
  });

  const resetFormValues = () => {
    setTitle("");
    setContent("");
    setCategory("");
    setBannerFile(null);
    setBannerPreview("");
  }

  const canPublish =
    title.trim() && content.trim() && category && !isPublishing;


  const handlePublish = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canPublish) return;

    setIsPublishing(true);
    setPublishError("");
    try {
      const formData = new FormData();
      formData.set("title", title.trim())
      formData.set("content", content.trim())
      formData.set("category", category)
      if(bannerFile){
        formData.set("file", bannerFile)
      } 
      const response = await fetch("/api/posts", {
        method: "POST",
        body: formData
      });
      if (!response.ok) {
        const result = await response.json().catch(() => null);
        throw new Error(
          result?.message ||
            result?.error ||
            "Your blog could not be published.",
        );
      }
      resetFormValues();
      setIsPublishing(false);      
      router.push("/blog");
    } catch (error) {
      setPublishError(
        error instanceof Error
          ? error.message
          : "Your blog could not be published.",
      );
      setIsPublishing(false);
    }
  };

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (!bannerFile) {
      setBannerPreview("");
      return;
    }
    const previewUrl = URL.createObjectURL(bannerFile);
    setBannerPreview(previewUrl);
    return () => URL.revokeObjectURL(previewUrl);
  }, [bannerFile]);
  if (status === "loading" || status === "unauthenticated"){
    return <PageLoader />;
  }

  return (
    <main className={styles.page}>
      <header className={styles.pageHeader}>
        <div>
          <p className={styles.eyebrow}>YOUR NEXT BLOG STARTS HERE</p>
          <h1 className={styles.pageTitle}>Write a blog</h1>
          <p className={styles.pageIntro}>
            Shape your thoughts into something worth sharing.
          </p>
        </div>
        {/* <span className={styles.draftBadge}><span /> Draft</span> */}
      </header>

      <form className={styles.form} onSubmit={handlePublish}>
        <section className={styles.editorCard} aria-label="Post editor">
          <label className={styles.fieldLabel} htmlFor="post-title">
            TITLE
          </label>
          <input
            id="post-title"
            className={styles.titleInput}
            type="text"
            placeholder="Give your blog a title..."
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={120}
            required
          />
          <div className={styles.titleMeta}>
            <span>A clear title helps readers find your blog.</span>
            <span>{title.length}/120</span>
          </div>

          <div className={styles.divider} />

          <span className={styles.fieldLabel}>
            BANNER IMAGE
            {/* <span className={styles.optionalLabel}>OPTIONAL</span> */}
            </span>
          <label className={styles.filePicker} htmlFor="post-banner">
            <span className={styles.fileIcon} aria-hidden="true">
              ↑
            </span>
            <span className={styles.filePickerText}>
              {bannerFile ? (
                <>
                  <strong>{bannerFile.name}</strong>
                  <small>Choose another image</small>
                </>
              ) : (
                <>
                  <strong>Choose an image</strong>
                  <small>PNG, JPG, GIF or WebP · up to 3 MB</small>
                </>
              )}
            </span>
            <span className={styles.browseButton}>Browse files</span>
          </label>
          <input
            id="post-banner"
            className={styles.fileInput}
            type="file"
            accept="image/png,image/jpeg,image/gif,image/webp"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (!file) return;
              if (file.size > 3 * 1024 * 1024) {
                setBannerError("Please choose an image smaller than 3 MB.");
                event.target.value = "";
                return;
              }else if (!["image/png", "image/jpeg", "image/gif", "image/webp"].includes(file.type)) {
                setBannerError("Please choose a PNG, JPG, GIF or WebP image.");
                event.target.value = "";
                return;
              }
              setBannerError("");
              setBannerFile(file);
            }}
          />
          <p className={bannerError ? styles.bannerError : styles.bannerHint}>
            {bannerError || "A wide image works best as your blog banner."}
          </p>
          {bannerPreview && (
            <div className={styles.bannerPreview}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={bannerPreview} alt="Selected blog banner preview" />
              <button
                type="button"
                className={styles.removeBanner}
                onClick={() => setBannerFile(null)}
              >
                Remove image
              </button>
            </div>
          )}

          <div className={styles.divider} />

          {/* <label className={styles.fieldLabel}>
            YOUR BLOG
          </label> */}
          <ContentEditor value={content} onChange={setContent} placeholder="Write your blog content here..."/>
          <div className={styles.contentMeta}>
            {content.trim()
              ? `${content.trim().split(/\s+/).length} words`
              : ""}
          </div>
        </section>

        <aside className={styles.sidebar}>
          <section className={styles.sideCard}>
            <h2 className={styles.sideTitle}>Blog settings</h2>
            <p className={styles.sideDescription}>
              Choose a category so readers can discover your blog.
            </p>
            <label className={styles.fieldLabel} htmlFor="post-category">
              CATEGORY
            </label>
            <select
              id="post-category"
              className={styles.categorySelect}
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              disabled={
                isCategoriesPending ||
                isCategoriesError ||
                categoryOptions.length === 0
              }
              required
            >
              <option value="" disabled>
                {isCategoriesPending
                  ? "Loading categories..."
                  : categoryOptions.length
                    ? "Choose a category"
                    : "No categories available"}
              </option>
              {categoryOptions.map((item) => (
                <option key={item.id} value={item.slug}>
                  {item.title}
                </option>
              ))}
            </select>
            {isCategoriesError && (
              <div className={styles.inlineError} role="alert">
                {categoriesError.message}{" "}
                <button type="button" onClick={() => refetchCategories()}>
                  Retry
                </button>
              </div>
            )}
          </section>

          <section className={styles.publishCard}>
            <p className={styles.publishHeading}>Ready to share?</p>
            <p className={styles.publishDescription}>
              Your blog will be published for everyone to read.
            </p>
            {publishError && (
              <p className={styles.publishError} role="alert">
                {publishError}
              </p>
            )}
            <button
              className={styles.publishButton}
              type="submit"
              disabled={!canPublish}
            >
              {isPublishing ? (
                <>
                  <span className={styles.spinner} /> Publishing...
                </>
              ) : (
                "Publish blog"
              )}
              {!isPublishing && <span aria-hidden="true">&gt;</span>}
            </button>
            <p className={styles.publishHint}>
              You can keep editing until you publish.
            </p>
          </section>
        </aside>
      </form>
    </main>
  );
};

export default WriteBlogPage;
