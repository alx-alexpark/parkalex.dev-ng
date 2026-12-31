import satori, { type SatoriOptions } from "satori";
import { Resvg } from "@resvg/resvg-js";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { type CollectionEntry } from "astro:content";
import postOgImage from "./og-templates/post";
import siteOgImage from "./og-templates/site";

const comicMonoDir = path.join(process.cwd(), "public", "fonts", "comic-mono");
const plexMonoDir = path.join(
  process.cwd(),
  "src",
  "assets",
  "fonts",
  "ibm-plex-mono"
);

const loadFont = async (dir: string, file: string) => {
  const buffer = await readFile(path.join(dir, file));
  return buffer.buffer.slice(
    buffer.byteOffset,
    buffer.byteOffset + buffer.byteLength
  ) as ArrayBuffer;
};

// Comic Mono is the site's own font. IBM Plex Mono is loaded alongside it so
// satori has something to fall back to for glyphs Comic Mono doesn't cover.
const [comicRegular, comicBold, plexRegular, plexBold] = await Promise.all([
  loadFont(comicMonoDir, "ComicMono.ttf"),
  loadFont(comicMonoDir, "ComicMono-Bold.ttf"),
  loadFont(plexMonoDir, "IBMPlexMono-Regular.ttf"),
  loadFont(plexMonoDir, "IBMPlexMono-Bold.ttf"),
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
