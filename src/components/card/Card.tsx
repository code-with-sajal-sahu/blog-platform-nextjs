import Image from "next/image";
import styles from "./card.module.css";
import Link from "next/link";
import { Post } from "@/types/post";
import { formatDate } from "../../../lib/utils";

interface CardProps {
  data: Post;
}
const Card = ({ data }: CardProps) => {
  return (
    <Link href={`/blog/${data.slug}`} className={styles.container}>
      <div className={styles.text_container}>
        <h1 className={styles.post_title}>{data.title}</h1>
        <div className={styles.meta}>
          <span className={styles.date}>{formatDate(data.createdAt)} - </span>
          <span className={styles.category}>{data.category.title}</span>
        </div>
        {/* <Link href={`/blog/${data.slug}`} className={styles.read_more}>
          Read More
        </Link> */}
      </div>
      <div className={styles.img_container}>
        <Image
          src={data.img || "/p1.jpeg"}
          alt={`${data.title} banner`}
          className={styles.image}
          width={200}
          height={100}
        />
      </div>
    </Link>
  );
};

export default Card;
