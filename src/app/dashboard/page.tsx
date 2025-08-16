"use client";
import { useRouter } from "next/navigation";
import { useAuth } from "@/webhooks/useAuth";
import Loader from "@/components/default/loader/Loader";
import styles from "./dashboard.module.scss";

export default function DashboardPage() {
  const router = useRouter();

  const { user, loading } = useAuth(true);
  const handleLogout = () => {
    console.log("[Dashboard] Logging out...");
    localStorage.removeItem("authUser");
    router.replace("/auth");
  };
  if (loading) return <Loader />;
  if (!user) return <p>کاربری پیدا نشد.</p>;

  return (
    <div className={styles.dashboard}>
      <div className={styles.profileCard}>
        <div className={styles.cover}></div>
        <img src={user.picture.large} alt="" className={styles.avatar} />
        <div className={styles.nameBox}>
          <h3 className={styles.name}>{user.name.first}</h3>
        </div>
        <div className={styles.stats}>
          <div>
            <span className={styles.number}>Email</span>
            <span className={styles.label}>{user.email}</span>
          </div>
          <div>
            <span className={styles.number}>city</span>
            <span className={styles.label}>{user.location.city}</span>
          </div>
        </div>

        <button className={styles.logoutBtn} onClick={handleLogout}>
          خروج از حساب
        </button>
      </div>
    </div>
  );
}
