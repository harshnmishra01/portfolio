import { writeFile } from "node:fs/promises";
import { createElement as h } from "react";
import { ImageResponse } from "next/og.js";
import { hero, site } from "../src/content/site.ts";

const image = new ImageResponse(
  h("div", {
    style: {
      display: "flex", flexDirection: "column", width: "100%", height: "100%",
      backgroundColor: "#f7f5f0", color: "#14161b", padding: "78px 84px",
      borderTop: "12px solid #cc4824",
    },
  },
  h("div", { style: { fontSize: 32, color: "#a33412" } }, hero.eyebrow),
  h("div", { style: { marginTop: 55, fontSize: 120, letterSpacing: -5 } }, site.name),
  h("div", { style: { fontSize: 62 } }, site.tagline),
  h("div", { style: { marginTop: "auto", fontSize: 40, color: "#a33412" } }, hero.stack)),
  { width: 1200, height: 630 },
);

await writeFile(new URL("../src/app/opengraph-image.png", import.meta.url),
  new Uint8Array(await image.arrayBuffer()));
