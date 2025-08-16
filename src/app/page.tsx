"use client";

import { useAuth } from "@/webhooks/useAuth";;
import Loader from "@/components/default/loader/Loader";

export default function HomePage() {
  const { user, loading } = useAuth(true);
  if (loading) return <Loader />;
  if (!user) return null;

  return null;
}
