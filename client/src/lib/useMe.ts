// client/src/lib/useMe.ts
import { useEffect, useState } from "react";

export type MeUser = {
  id: number;
  email: string;
  fullName: string;
  role: "student" | "teacher" | "admin";
};

export function useMe() {
  const [user, setUser] = useState<MeUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadMe() {
      try {
        const res = await fetch("/api/auth/me", {
          credentials: "include",
        });

        const data = await res.json();
        if (!cancelled) {
          setUser(data.user ?? null);
        }
      } catch (e) {
        if (!cancelled) setUser(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadMe();

    return () => {
      cancelled = true;
    };
  }, []);

  return { user, loading };
}