import styles from "./homepage.module.css";
import CardList from "@/components/cardList/CardList";
import CategoryList from "@/components/categoryList/CategoryList";
import Featured from "@/components/featured/Featured";
import Menu from "@/components/menu/Menu";
import PageLoader from "@/components/pageLoader/PageLoader";
import { Suspense } from "react";

const HomeContent = async () => {

  return (
    <>
      <Featured />
      <CategoryList />
      <div className={styles.content_section}>
        <CardList page={1} pagination={false} section="Home"/>
        <Menu />
      </div>
    </>
  );
};

export default function Home() {
  return (
    <div className={styles.container}>
      <Suspense fallback={<PageLoader />}>
        <HomeContent />
      </Suspense>
    </div>
  );
}
