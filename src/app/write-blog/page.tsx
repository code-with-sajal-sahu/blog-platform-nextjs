"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./writeBlog.module.css";
import type { Block } from "@blocknote/core";
import BlockNoteEditor from "@/components/blockNoteEditor/DynamicBlockNoteEditor";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import PageLoader from "@/components/pageLoader/PageLoader";

const WriteBlogPage = () => {
  const { status } = useSession();
  const [open, setOpen] = useState(false);
  const [content, setContent] = useState<Block[]>([]);
  const [title, setTitle] = useState("");
  const [saveMessage, setSaveMessage] = useState("");
  const router = useRouter();


  const handlePublish = () => {
    // Connect this structured document to the article API when persistence is added.
    // setSaveMessage(
    //   content.length > 0
    //     ? "Your article content is ready to save."
    //     : "Add some content before publishing.",
    // );
    console.log({title, content})
  };

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login");
    }
  }, [status, router]);

  if (status === "loading" || status === "unauthenticated") {
    return <PageLoader />;
  }
  return (
    <div className={styles.container}>
      <input
        type="text"
        placeholder="Title"
        className={styles.input}
        name="title"
        onChange={(e) => setTitle(e.target.value)}
        value={title}
      />
      <div className={styles.editor}>
        <label className={styles.button} htmlFor="cover-img-field">
          <Image src="/plus.png" alt="" width={16} height={16} />
        </label>
        <input id="cover-img-field" type="file" accept="image/*" hidden />
        {/* {open && (
          <div className={styles.add}>
            <button className={styles.add_button}>
              <Image src="/image.png" alt="" width={16} height={16} />
            </button>
            <button className={styles.add_button}>
              <Image src="/external.png" alt="" width={16} height={16} />
            </button>
            <button className={styles.add_button}>
              <Image src="/video.png" alt="" width={16} height={16} />
            </button>
          </div>
        )} */}
      </div>
      {/* <BlockNoteEditor
        onChange={setContent}
        className={styles.blocknote_editor}
      /> */}
      <div className={styles.content_input_box}>
        <textarea className={styles.content_input}/>
      </div>
      <button className={styles.publish_btn} onClick={handlePublish}>
        Publish
      </button>
      {saveMessage && (
        <p role="status" className={styles.save_message}>
          {saveMessage}
        </p>
      )}
    </div>
  );
};

export default WriteBlogPage;
