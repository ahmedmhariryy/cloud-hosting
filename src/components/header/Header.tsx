import Link from "next/link";
import styles from "@/components/header/header.module.css";
import Navbar from "./Navbar";
import { AiOutlineLogin } from "react-icons/ai";

const Header = () => {
  return (
    <header className={styles.header}>
      <div className="container-custom flex justify-between items-center h-20">
        <Navbar />
        <div className={styles.right}>
          <Link href="/login" className={styles.btn}>
            <AiOutlineLogin />
            Login
          </Link>
          <Link href="/register" className={styles.btn}>
            Register
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
