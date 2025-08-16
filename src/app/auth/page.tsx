"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth } from "@/webhooks/useAuth";
import Loader from "@/components/default/loader/Loader";
import Input from "@/components/ui/Input/Input";
import Button from "@/components/ui/Button/Button";
import styles from "./auth.module.scss";

const schema = z.object({
  phone: z.string().regex(/^09\d{9}$/, "شماره موبایل معتبر نیست"),
});

type FormData = z.infer<typeof schema>;

export default function AuthPage() {
  const router = useRouter();
  const { loading } = useAuth(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onTouched",
  });

  if (loading) return <Loader />;

  const onSubmit = async (data: FormData) => {
    try {
      const res = await fetch("https://randomuser.me/api/?results=1&nat=us");
      if (!res.ok) throw new Error("خطا در دریافت داده!");
      const json = await res.json();
      const user = json.results[0];
      localStorage.setItem("authUser", JSON.stringify(user));
      router.push("/dashboard");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className={styles.authPage}>
      <div className={styles.leftPanel}>
        <img src="/img/htmlCss.png" alt="HTML & CSS" className={styles.logo} />
      </div>
      <div className={styles.rightPanel}>
        <h2>ورود به سایت</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Input
            placeholder="شماره موبایل"
            error={errors.phone?.message}
            {...register("phone")}
          />
          <Button
            type="submit"
            variant="primary"
            size="md"
            disabled={isSubmitting}
          >
            {isSubmitting ? "در حال ورود..." : "ورود به پنل کاربری"}
          </Button>
        </form>
      </div>
    </div>
  );
}
