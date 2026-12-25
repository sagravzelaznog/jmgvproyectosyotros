"use client";

import { useEffect } from "react";
import { useAuth } from "@/components/providers/AuthProvider";
import Link from "next/link";

export default function VoltioFacilPage() {
  const { user } = useAuth();

  // Recibe el progreso desde el iframe de VoltioFácil y lo sincroniza con Firebase
  useEffect(() => {
    const handleMessage = async (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (event.data && event.data.type === "SAVE_PROGRESS" && user) {
        try {
          const token = await user.getIdToken();
          await fetch("/api/user/save-progress", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              lessonId: "voltiofacil",
              score: event.data.score,
              total: event.data.total,
            }),
          });
        } catch (error) {
          console.error("Error guardando progreso de VoltioFácil:", error);
        }
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-amber-400 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="-mx-4 sm:-mx-6 lg:-mx-8 -my-8 flex flex-col h-[calc(100vh-65px)] bg-slate-950">
      <div className="bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 py-2.5 flex items-center justify-between gap-3 shrink-0">
        <Link
          href="/dashboard"
          className="text-cyan-400 hover:text-cyan-300 font-bold text-sm flex items-center gap-2 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Volver al Dashboard
        </Link>
        <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-amber-300">
          <span>⚡ VoltioFácil — Electricidad Básica Interactiva</span>
        </div>
      </div>

      <div className="flex-1 relative w-full bg-[#060a13]">
        <iframe
          src={`/voltiofacil/index.html?uid=${encodeURIComponent(user.uid)}`}
          className="absolute inset-0 w-full h-full border-0"
          title="VoltioFácil — Electricidad Básica Interactiva"
          allowFullScreen
        />
      </div>
    </div>
  );
}
