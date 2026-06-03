"use client";
import { useState } from "react";
import Link from "next/link";
import styles from "@/components/header/header.module.css";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";
import {
  FaHome,
  FaInfoCircle,
  FaNewspaper,
  FaUserShield,
} from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.topBar}>
        <Link href="/" className={styles.logo}>
          Hosty
        </Link>

        <button className={styles.menuBtn} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <IoClose /> : <GiHamburgerMenu />}
        </button>
      </div>

      <ul className={`${styles.navLinks} ${isOpen ? styles.showMenu : ""}`}>
        <li onClick={() => setIsOpen(false)} className={styles.navItem}>
          <Link href="/">
            <FaHome /> Home
          </Link>
        </li>

        <li onClick={() => setIsOpen(false)} className={styles.navItem}>
          <Link href="/articles">
            <FaNewspaper /> Articles
          </Link>
        </li>

        <li onClick={() => setIsOpen(false)} className={styles.navItem}>
          <Link href="/about">
            <FaInfoCircle /> About
          </Link>
        </li>

        <li onClick={() => setIsOpen(false)} className={styles.navItem}>
          <Link href="/admin">
            <FaUserShield /> Admin
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
