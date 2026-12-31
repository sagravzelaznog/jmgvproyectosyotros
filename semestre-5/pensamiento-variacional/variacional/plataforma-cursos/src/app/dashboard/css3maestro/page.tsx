"use client";

import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/components/providers/AuthProvider";
import Link from "next/link";

const CSS3MAESTRO_ORIGIN = "https://css3-maestro-conocer.vercel.app";

export default function Css3MaestroPage() {
  const { user } = useAuth();
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [ssoToken, setSsoToken] = useState<string | null>(null);
  const [iframeReady, setIframeReady] = useState(false);

  // Solicitar Custom Token de un solo uso para iniciar sesión automáticamente en el proyecto Vercel independiente
  useEffect(() => {
    let cancelled = false;

    async function fetchSsoToken() {
      if (!user) return;
      try {
        const idToken = await user.getIdToken();
        const res = await fetch("/api/auth/sso-token", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${idToken}`,
          },
        });
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled && data.customToken) {
          setSsoToken(data.customToken);
        }
      } catch (error) {
        console.error("Error obteniendo token SSO para CSS3 Maestro:", error);
      }
    }

    fetchSsoToken();
    return () => {
      cancelled = true;
    };
  }, [user]);

  const sendSsoToIframe = (token: string | null) => {
    if (!token || !iframeRef.current?.contentWindow) return;
    try {
      iframeRef.current.contentWindow.postMessage(
        {
          type: "FIREBASE_SSO_TOKEN",
          customToken: token,
        },
        CSS3MAESTRO_ORIGIN
      );
    } catch {
      // El iframe aún está navegando hacia su origen destino; se reintentará al recibir CSS3MAESTRO_READY_FOR_SSO
    }
  };

  useEffect(() => {
    if (ssoToken && iframeReady) {
      sendSsoToIframe(ssoToken);
    }
  }, [ssoToken, iframeReady]);

  // Escuchar solicitud de SSO y guardado de progreso desde https://css3-maestro-conocer.vercel.app
  useEffect(() => {
    const handleMessage = async (event: MessageEvent) => {
      if (event.origin !== CSS3MAESTRO_ORIGIN) return;
      if (!event.data || typeof event.data !== "object") return;

      if (
        event.data.type === "CSS3MAESTRO_READY_FOR_SSO" ||
        event.data.type === "HTML5MAESTRO_READY_FOR_SSO"
      ) {
        setIframeReady(true);
        if (ssoToken) sendSsoToIframe(ssoToken);
        return;
      }

      if (event.data.type === "SAVE_PROGRESS" && user) {
        try {
          const token = await user.getIdToken();
          await fetch("/api/user/save-progress", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              lessonId: "css3-maestro-conocer",
              score: event.data.score,
              total: event.data.total,
            }),
          });
        } catch (error) {
          console.error("Error guardando progreso de CSS3 Maestro:", error);
        }
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [user, ssoToken]);

  if (!user) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-violet-400 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="-mx-4 sm:-mx-6 lg:-mx-8 -my-8 flex flex-col h-[calc(100vh-65px)] bg-slate-950">
      <div className="bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <Link
          href="/dashboard"
          className="text-violet-400 hover:text-violet-300 font-bold text-sm flex items-center gap-2 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Volver al Dashboard
        </Link>
        <div className="flex items-center gap-3 text-xs sm:text-sm">
          <span className="font-semibold text-violet-300">
            🎨 CSS3 Maestro Interactivo (CONOCER)
          </span>
          <a
            href={CSS3MAESTRO_ORIGIN}
            target="_blank"
            rel="noopener noreferrer"
            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-sky-300 text-xs font-semibold transition"
          >
            Abrir en nueva pestaña ↗
          </a>
        </div>
      </div>

      <div className="flex-1 relative w-full bg-[#070b14]">
        <iframe
          ref={iframeRef}
          src={CSS3MAESTRO_ORIGIN}
          onLoad={() => {
            setIframeReady(true);
            sendSsoToIframe(ssoToken);
          }}
          className="absolute inset-0 w-full h-full border-0"
          title="CSS3 Maestro Interactivo (CONOCER)"
          allow="fullscreen"
        />
      </div>
    </div>
  );
}
