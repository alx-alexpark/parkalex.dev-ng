import type { Site, SocialObjects } from "./types";

export const SITE: Site = {
  website: "https://parkalex.dev/", // replace this with your deployed domain
  author: "Alex Park",
  desc: "My personal website",
  title: "Alex Park",
  ogImage: "og.png",
  postPerPage: 10,
};

export const LOCALE = ["en-US"]; // set to [] to use the environment default

export const LOGO_IMAGE = {
  enable: false,
  svg: true,
  width: 216,
  height: 46,
};

export const SOCIALS: SocialObjects = [
  {
    name: "Github",
    href: "https://github.com/alx-alexpark",
    linkTitle: `${SITE.title} on GitHub`,
    active: true,
  },
  {
    name: "Mail",
    href: "/contact", // the address is behind a proof of work gate there
    linkTitle: `Contact ${SITE.title}`,
    active: true,
  },
];
