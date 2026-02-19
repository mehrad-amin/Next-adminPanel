"use client";
import styles from "../sidebar/SideBar.module.css";
import {
  MdDashboard,
  MdSupervisedUserCircle,
  MdShoppingBag,
  MdAttachMoney,
  MdWork,
  MdAnalytics,
  MdPeople,
  MdOutlineSettings,
  MdHelpCenter,
  MdLogout,
  MdClose,
  MdMenu,
} from "react-icons/md";
import MenuLink from "./menuLink/MenuLink";
import Image from "next/image";

const menuItems = [
  {
    title: "Pages",
    list: [
      {
        title: "Dashboard",
        path: "/dashboard",
        icon: <MdDashboard />,
      },
      {
        title: "Users",
        path: "/dashboard/users",
        icon: <MdSupervisedUserCircle />,
      },
      {
        title: "Products",
        path: "/dashboard/products",
        icon: <MdShoppingBag />,
      },
      {
        title: "Transactions",
        path: "/dashboard/transactions",
        icon: <MdAttachMoney />,
      },
    ],
  },
  {
    title: "Analytics",
    list: [
      {
        title: "Revenue",
        path: "/dashboard/revenue",
        icon: <MdWork />,
      },
      {
        title: "Reports",
        path: "/dashboard/reports",
        icon: <MdAnalytics />,
      },
      {
        title: "Teams",
        path: "/dashboard/teams",
        icon: <MdPeople />,
      },
    ],
  },
  {
    title: "User",
    list: [
      {
        title: "Settings",
        path: "/dashboard/settings",
        icon: <MdOutlineSettings />,
      },
      {
        title: "Help",
        path: "/dashboard/help",
        icon: <MdHelpCenter />,
      },
    ],
  },
];
const SideBar = ({ isOpen, setIsOpen }) => {
  return (
    <div className={`${styles.container} ${!isOpen ? styles.closed : ""}`}>
      <div className={styles.user}>
        <Image
          className={styles.userImage}
          src="/noavatar.png"
          alt="user"
          width={50}
          height={50}
        />
        {isOpen && (
          <div className={styles.userDetails}>
            <span className={styles.userName}>Mehrad</span>
            <span className={styles.userTitle}>Admin</span>
          </div>
        )}
        {/* toggle button */}
        <button
          className={styles.toggle}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? <MdClose /> : <MdMenu />}
        </button>
      </div>
      <ul className={styles.list}>
        {menuItems.map((cat, index) => (
          <li key={index}>
            {isOpen && <span className={styles.cat}>{cat.title}</span>}
            {cat.list.map((item, index) => (
              <MenuLink key={index} item={item} isOpen={isOpen} />
            ))}
          </li>
        ))}
      </ul>
      <button className={styles.logout}>
        <MdLogout />
        {isOpen && "Logout"}
      </button>
    </div>
  );
};

export default SideBar;
