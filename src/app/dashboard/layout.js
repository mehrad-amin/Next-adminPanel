"use client";
import NavBar from "../ui/dashboard/navbar/NavBar";
import SideBar from "../ui/dashboard/sidebar/SideBar";
import styles from "../ui/dashboard/dashboard.module.css";
import { useState } from "react";

const Layout = ({ children }) => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className={`${styles.container}`}>
      <div className={`${!isOpen ? styles.closed : styles.menu}`}>
        <SideBar isOpen={isOpen} setIsOpen={setIsOpen} />
      </div>
      <div className={styles.content}>
        <NavBar />
        {children}
      </div>
    </div>
  );
};

export default Layout;
