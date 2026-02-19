"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import styles from "./Pagination.module.css";
const Pagination = ({ count }) => {
  const pathName = usePathname();
  const searchParams = useSearchParams();
  const page = searchParams?.get("page") || 1;
  const { replace } = useRouter();
  const params = new URLSearchParams(searchParams);
  const ITEM_PER_PAGE = 2;
  const hasPrev = ITEM_PER_PAGE * (+page - 1) > 0;
  const hasNext = ITEM_PER_PAGE * (+page - 1) + ITEM_PER_PAGE < count;
  const changePageHandler = (type) => {
    if (type === "prev") {
      params.set("page", +page - 1);
      console.log(params);
    } else {
      params.set("page", +page + 1);
      console.log("next");
    }
    replace(`${pathName}?${params}`);
  };
  return (
    <div className={styles.container}>
      <button
        className={styles.button}
        disabled={!hasPrev}
        onClick={() => changePageHandler("prev")}
      >
        Previous
      </button>
      <button
        className={styles.button}
        disabled={!hasNext}
        onClick={() => changePageHandler("next")}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
