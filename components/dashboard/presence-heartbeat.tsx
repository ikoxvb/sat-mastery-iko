"use client";

import { useEffect } from "react";
import { hasSupabaseEnv } from "@/lib/supabase/client";

const HEARTBEAT_MS = 60_000;

export function PresenceHeartbeat() {
  useEffect(() => {
    if (!hasSupabaseEnv()) {
      return;
    }

    const ping = () => {
      fetch("/api/profile/presence", {
        method: "POST",
        credentials: "include",
        cache: "no-store",
      }).catch(() => {});
    };

    ping();
    const timer = window.setInterval(ping, HEARTBEAT_MS);

    return () => window.clearInterval(timer);
  }, []);

  return null;
}
