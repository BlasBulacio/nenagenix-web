import React, { useEffect, useRef, useState } from "react";
import { LinksFunction, MetaFunction } from "@remix-run/node";

import { Countdown } from "~/components/Countdown";
import styles from "~/styles/index.css?url";

export const meta: MetaFunction = () => {
  return [
    { title: "Nenagenix" },
    { name: "description", content: "Sitio oficial de Nenagenix." },
  ];
};

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: styles },
  {
    rel: "preload",
    as: "image",
    href: "/resources/background-desktop.png",
    media: "(orientation: landscape)",
  },
  {
    rel: "preload",
    as: "image",
    href: "/resources/background-mobile.png",
    media: "(orientation: portrait)",
  },
];

export default function Index() {
  const artworkRef = useRef<HTMLImageElement>(null);
  const [isArtworkReady, setIsArtworkReady] = useState(false);
  const [areFontsReady, setAreFontsReady] = useState(false);

  const revealArtwork = (img: HTMLImageElement | null) => {
    if (!img) {
      return;
    }

    if (typeof img.decode === "function") {
      img
        .decode()
        .catch(() => {
          // Si decode falla en algún navegador, mostramos la imagen igual
        })
        .finally(() => {
          setIsArtworkReady(true);
        });
      return;
    }

    setIsArtworkReady(true);
  };

  useEffect(() => {
    const img = artworkRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      revealArtwork(img);
    }

    let cancelled = false;
    const markFontsReady = () => {
      if (!cancelled) {
        setAreFontsReady(true);
      }
    };

    const fallbackTimer = window.setTimeout(markFontsReady, 3500);

    if (typeof document !== "undefined" && "fonts" in document) {
      Promise.all([
        document.fonts.load('400 16px "NenagenixRoman"'),
        document.fonts.load('400 16px "NenagenixLight"'),
      ])
        .catch(() => {
          // Si falla la API de fuentes, continuamos igual
        })
        .finally(() => {
          window.clearTimeout(fallbackTimer);
          markFontsReady();
        });
    } else {
      window.clearTimeout(fallbackTimer);
      markFontsReady();
    }

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  const isReady = isArtworkReady && areFontsReady;

  const handleContextMenu = (event: React.MouseEvent<HTMLImageElement>) => {
    event.preventDefault();
  };

  return (
    <main className={`home-container${isReady ? " is-ready" : ""}`}>
      <noscript>
        <style>{`
          .page-loader { display: none !important; }
          .artwork-hero, .footer { opacity: 1 !important; }
        `}</style>
      </noscript>

      <div
        className={`page-loader${isReady ? " is-hidden" : ""}`}
        role="status"
        aria-label="Cargando"
        aria-hidden={isReady}
      >
        <span className="page-loader-spinner" />
      </div>

      <picture className="artwork-picture">
        <source
          media="(orientation: portrait)"
          srcSet="/resources/background-mobile.png"
        />
        <img
          ref={artworkRef}
          className="artwork-hero"
          src="/resources/background-desktop.png"
          alt="Nenagenix"
          width={1920}
          height={1080}
          decoding="async"
          onLoad={(event) => revealArtwork(event.currentTarget)}
          onError={() => setIsArtworkReady(true)}
          onContextMenu={handleContextMenu}
          draggable={false}
        />
      </picture>

      <Countdown isReady={isReady} />

      <footer className="footer">
        <div className="footer-text-container">
          <p>Nenagenix 2026 ©</p>
          <p>Bohemian Groove Corp ®</p>
        </div>
      </footer>
    </main>
  );
}
