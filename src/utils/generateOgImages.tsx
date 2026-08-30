import satori, { type SatoriOptions } from "satori";
import { Resvg } from "@resvg/resvg-js";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { type CollectionEntry } from "astro:content";
import postOgImage from "./og-templates/post";
import siteOgImage from "./og-templates/site";

const fontDir = path.join(process.cwd(), "public", "fonts", "comic-mono");

const loadLocalFont = async (file: string) => {
  const buffer = await readFile(path.join(fontDir, file));
  return buffer.buffer.slice(
    buffer.byteOffset,
    buffer.byteOffset + buffer.byteLength
  ) as ArrayBuffer;
};

// Comic Mono is the site's own font. IBM Plex Mono is loaded alongside it so
// satori has something to fall back to for glyphs Comic Mono doesn't cover.
const fetchFallbackFont = async (variant: "regular" | "bold") => {
  const res = await fetch(
    `https://www.1001fonts.com/download/font/ibm-plex-mono.${variant}.ttf`
  );
  return res.arrayBuffer();
};

const [comicRegular, comicBold, plexRegular, plexBold] = await Promise.all([
  loadLocalFont("ComicMono.ttf"),
  loadLocalFont("ComicMono-Bold.ttf"),
  fetchFallbackFont("regular"),
  fetchFallbackFont("bold"),
]);

const options: SatoriOptions = {
  width: 1200,
  height: 630,
  embedFont: true,
  fonts: [
    {
      name: "Comic Mono",
      data: comicRegular,
      weight: 400,
      style: "normal",
    },
    {
      name: "Comic Mono",
      data: comicBold,
      weight: 700,
      style: "normal",
    },
    {
      name: "IBM Plex Mono",
      data: plexRegular,
      weight: 400,
      style: "normal",
    },
    {
      name: "IBM Plex Mono",
      data: plexBold,
      weight: 700,
      style: "normal",
    },
  ],
};

function svgBufferToPngBuffer(svg: string) {
  const resvg = new Resvg(svg);
  const pngData = resvg.render();
  return pngData.asPng();
}

export async function generateOgImageForPost(post: CollectionEntry<"blog">) {
  const svg = await satori(postOgImage(post), options);
  return svgBufferToPngBuffer(svg);
}

export async function generateOgImageForSite() {
  const svg = await satori(siteOgImage(), options);
  return svgBufferToPngBuffer(svg);
}
