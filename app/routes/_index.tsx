import React from "react";
import { LinksFunction, MetaFunction } from "@remix-run/node";

import styles from "~/styles/index.css?url";

export const meta: MetaFunction = () => {
  return [
    { title: "Nenagenix" },
    { name: "description", content: "Sitio oficial de Nenagenix." },
  ];
};

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: styles },
  { rel: "preload", as: "image", href: "/resources/img2.png" },
];

export default function Index() {
  const handleContextMenu = (event: React.MouseEvent<HTMLImageElement>) => {
    event.preventDefault();
  };

  return (
    <main className="home-container">
      <img
        className="artwork-hero"
        src="/resources/img2.png"
        alt="Nenagenix"
        onContextMenu={handleContextMenu}
        draggable={false}
      />

      <footer className="footer">
        <div className="footer-text-container">
          <p>Nenagenix 2026 ©</p>
          <p>Bohemian Groove Corp ®</p>
        </div>
      </footer>
    </main>
  );
}
