"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

interface EmbedPreviewFrameProps {
  src: string;
  title: string;
  defaultHeight: number;
  theme: "light" | "dark";
}

function normalizePath(p: string): string {
  return p.replace(/\.html$/, "").replace(/\/$/, "");
}

export function EmbedPreviewFrame({
  src,
  title,
  defaultHeight,
  theme,
}: EmbedPreviewFrameProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  const [frameHeight, setFrameHeight] = useState(defaultHeight);

  const pushTheme = useCallback(() => {
    iframeRef.current?.contentWindow?.postMessage(
      { theme: themeRef.current },
      "*"
    );
  }, []);

  useEffect(() => {
    pushTheme();
  }, [theme, pushTheme]);

  useEffect(() => {
    const targetPath = normalizePath(src);

    const onMessage = (e: MessageEvent) => {
      const data = e.data;
      if (!data || typeof data !== "object" || typeof data.src !== "string") {
        return;
      }
      if (normalizePath(data.src) !== targetPath) return;

      if (data.type === "sagar-embed-ready") {
        pushTheme();
      } else if (
        data.type === "sagar-embed-height" &&
        typeof data.height === "number" &&
        data.height > 120
      ) {
        setFrameHeight(Math.max(defaultHeight, data.height));
      }
    };

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [src, defaultHeight, pushTheme]);

  return (
    <div
      className="w-full overflow-hidden transition-[height] duration-200"
      style={{ height: `${frameHeight}px` }}
    >
      <iframe
        ref={iframeRef}
        src={`${src}#embed`}
        scrolling="no"
        loading="lazy"
        title={title}
        onLoad={pushTheme}
        className="w-full h-full border-0 block bg-transparent"
      />
    </div>
  );
}
