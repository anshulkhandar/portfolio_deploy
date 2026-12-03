"use client";

import { useEffect } from "react";

export function StringTuneManager() {
  useEffect(() => {
    let tuneInstance: any = null;
    let isCancelled = false;

    async function init() {
      // StringTune relies on browser APIs (window, document, RAF)
      if (typeof window === "undefined") return;

      try {
        const {
          StringTune,
          StringMagnetic,
          StringTilt,
          StringSpotlight,
          StringParallax,
        } = await import("@fiddle-digital/string-tune");

        if (isCancelled) return;

        tuneInstance = StringTune.getInstance();
        tuneInstance.use(StringMagnetic);
        tuneInstance.use(StringTilt);
        tuneInstance.use(StringSpotlight);
        tuneInstance.use(StringParallax);

        // Start animation loop with 60 FPS
        tuneInstance.start(60);
      } catch (err) {
        console.warn("[StringTune] Engine initialization notice:", err);
      }
    }

    const timer = setTimeout(() => {
      init();
    }, 80);

    return () => {
      clearTimeout(timer);
      isCancelled = true;
      try {
        if (tuneInstance && typeof tuneInstance.destroy === "function") {
          tuneInstance.destroy();
        }
      } catch {
        // ignore on cleanup
      }
    };
  }, []);

  return null;
}

