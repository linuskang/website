"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    __startOneko?: () => void;
    __onekoCleanup?: (() => void) | null;
  }
}

export default function Oneko() {
  useEffect(() => {
    let active = true;

    if (window.__startOneko) {
      window.__startOneko();
    } else {
      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[src="/oneko.js"]',
      );

      const handleLoad = () => {
        if (!active) {
          window.__onekoCleanup?.();
        } else if (!document.getElementById("oneko")) {
          window.__startOneko?.();
        }
      };

      if (existingScript) {
        existingScript.addEventListener("load", handleLoad, { once: true });
      } else {
        const script = document.createElement("script");
        script.src = "/oneko.js";
        script.async = true;
        script.addEventListener("load", handleLoad, { once: true });
        document.body.appendChild(script);
      }
    }

    return () => {
      active = false;
      window.__onekoCleanup?.();
    };
  }, []);

  return null;
}
