"use client";
import { MdSearch } from "react-icons/md";
import styles from "./Search.module.css";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const Search = ({ placeholder }) => {
  const { replace } = useRouter();
  const searchParams = useSearchParams();
  const pathName = usePathname();
  const searchHandler = (e) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", 1);
    if (e.target.value) {
      params.set("q", e.target.value);
    } else {
      params.delete("q");
    }

    replace(`${pathName}?${params}`);
  };

  return (
    <div className={styles.container}>
      <MdSearch />
      <input
        type="text"
        placeholder={placeholder}
        className={styles.input}
        onChange={searchHandler}
      />
    </div>
  );
};

export default Search;
