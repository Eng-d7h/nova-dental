"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useNova } from "@/controllers/NovaProvider";
import { useScrolled } from "@/controllers/useScrolled";
import { isWebGLAvailable } from "@/lib/three/webgl";
import type { SceneParams } from "@/models/types";

type Status = "loading" | "ready" | "fallback";

/**
 * Full-screen WebGL layer behind the page. Three.js loads only in the browser.
 * Browsers without WebGL get a still image of the tooth in the hero instead.
 */
export default function ToothCanvas() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const params = useRef<SceneParams>({});
  const [status, setStatus] = useState<Status>("loading");
  const scene = useNova().treatment.current.scene;
  const pastHero = useScrolled(400);

  useEffect(() => {
    params.current = scene;
  }, [scene]);

  useEffect(() => {
    let dispose: (() => void) | undefined;
    let cancelled = false;
    const start = async () => {
      if (!isWebGLAvailable()) {
        if (!cancelled) setStatus("fallback");
        return;
      }
      const { createToothEngine } = await import("@/lib/three/toothEngine");
      if (cancelled || !canvas.current) return;
      try {
        dispose = createToothEngine({
          canvas: canvas.current,
          sections: ["hero", "about", "treatments", "doctors", "book"],
          treatmentSection: "treatments",
          dragTarget: document.getElementById("tooth-stage"),
          getParams: () => params.current,
          onReady: () => setStatus("ready"),
        });
      } catch (err) {
        console.warn("3D scene unavailable, showing the still image instead.", err);
        setStatus("fallback");
      }
    };
    start();
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);

  if (status === "fallback") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 top-[8svh] bottom-[22svh] z-0 transition-opacity duration-700 ${pastHero ? "opacity-0" : "opacity-100"}`}
      >
        <Image src="/img/tooth-fallback.png" alt="" fill priority sizes="60vw" className="object-contain" />
      </div>
    );
  }

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className={`fixed inset-0 z-0 block size-full transition-opacity duration-1000 ${status === "ready" ? "opacity-100" : "opacity-0"}`}
    />
  );
}
