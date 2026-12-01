import Image from "next/image";
import Menu from "@/components/menu/Menu";
import styles from "./blogDetail.module.css";
import Comments from "@/components/comments/Comments";
import { Suspense } from "react";
import PageLoader from "@/components/pageLoader/PageLoader";
import { Post } from "@/types/post";
import { SinglePostResponse } from "@/types/api";
import { formatDate } from "../../../../lib/utils";
import RenderEditorContent from "@/components/mdxEditor/RenderEditorContent";
import {cacheLife} from "next/cache"

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

interface BlogDetailContentProps {
  params: Promise<{ slug: string }>;
}

const getData = async (slug: string): Promise<Post> => {
  "use cache";
  cacheLife("hours");  
  const resp = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/posts/${slug}`,
  );
  if (!resp.ok) {
    throw new Error("Failed");
  }
  const data: SinglePostResponse = await resp.json();

  return data.post;
};

const BlogDetailContent = async ({ params }: BlogDetailContentProps) => {
  const { slug } = await params;
  const data = await getData(slug);
  return (
    <>
      <div className={styles.post_container}>
        <div className={styles.info_section}>
          {data.img && (
            <div className={styles.info_img}>
              <Image
                src={data.img}
                alt={`${data.title} banner`}
                className={styles.image}
                width={600}
                height={450}
              />
            </div>
          )}
          <div className={styles.info_text}>
            <h1 className={styles.blog_title}>{data.title}</h1>
            <div className={styles.blog_meta}>
              <div className={styles.author_img}>
                <Image
                  src={data.user.image || "/avatar-placeholder.jpg"}
                  alt=""
                  fill
                  className={styles.avatar}
                />
              </div>
              <div className={styles.meta_text}>
                <span className={styles.author_text}>{data.user.name}</span>
                <span className={styles.date}>
                  {formatDate(data.createdAt)}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.content_section}>
          <div className={styles.blog_desc}>
              <RenderEditorContent content={data.desc} />
            <div className={styles.comment}>
              <Comments slug={slug} />
            </div>
          </div>
        </div>
      </div>
      <Suspense fallback={null}>
        <Menu />
      </Suspense>
    </>
  );
};
const BlogDetailPage = ({ params }: BlogDetailPageProps) => {
  return (
    <Suspense fallback={<PageLoader />}>
      <div className={styles.container}>
        <BlogDetailContent params={params} />
      </div>
    </Suspense>
  );
};

export default BlogDetailPage;
