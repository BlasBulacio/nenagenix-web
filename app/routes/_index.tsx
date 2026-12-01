import React from "react";
import { LinksFunction, MetaFunction } from "@remix-run/node";

import styles from "~/styles/index.css?url";

const WEBP_SRC_SET =
  "/resources/img2-1200.webp 1200w, /resources/img2-2048.webp 2048w, /resources/img2-3024.webp 3024w";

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
    type: "image/webp",
    imageSrcSet: WEBP_SRC_SET,
    imageSizes: "100vw",
  },
];

export default function Index() {
  const handleContextMenu = (event: React.MouseEvent<HTMLImageElement>) => {
    event.preventDefault();
  };

  return (
    <main className="home-container">
      <picture className="artwork-picture">
        <source type="image/webp" srcSet={WEBP_SRC_SET} sizes="100vw" />
        <img
          className="artwork-hero"
          src="/resources/img2-fallback.jpg"
          alt="Nenagenix"
          width={3024}
          height={4032}
          decoding="sync"
          onContextMenu={handleContextMenu}
          draggable={false}
        />
      </picture>

      <footer className="footer">
        <div className="footer-text-container">
          <p>Nenagenix 2026 ©</p>
          <p>Bohemian Groove Corp ®</p>
        </div>
      </footer>
    </main>
  );
}
