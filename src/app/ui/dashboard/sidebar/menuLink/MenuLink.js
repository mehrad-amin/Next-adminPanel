"use client";
import Link from "next/link";
import styles from "../menuLink/MenuLink.module.css";
import { usePathname } from "next/navigation";

const MenuLink = ({ item, isOpen }) => {
  const pathName = usePathname();
  console.log(pathName);
  return (
    <Link
      className={`${styles.container} ${
        pathName === item.path ? styles.active : ""
      }`}
      href={item.path}
    >
      {item.icon}
      {isOpen && item.title}
    </Link>
  );
};

export default MenuLink;
