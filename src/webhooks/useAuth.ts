"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { UserData } from "@/types/user";



export const useAuth = (requireAuth: boolean = true) => {
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const stored = localStorage.getItem("authUser");

    if (!stored) {
      setLoading(false);
      if (requireAuth) router.replace("/auth");
      return;
    }

    try {
      const parsed: UserData = JSON.parse(stored);
      setUser(parsed);
      if (requireAuth && parsed) {
        router.replace("/dashboard");
      }
    } catch (err) {
      localStorage.removeItem("authUser");
      if (requireAuth) router.replace("/auth");
    } finally {
      setLoading(false);
    }
  }, [requireAuth, router]);

  return { user, loading };
};
