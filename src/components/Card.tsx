import { slugifyStr } from "@utils/slugify";
import Datetime from "./Datetime";
import type { CollectionEntry } from "astro:content";

export interface Props {
  href?: string;
  frontmatter: Pick<
    CollectionEntry<"blog">["data"],
    "title" | "description"
  > & {
    pubDatetime?: Date; // projects have no date
  };
  secHeading?: boolean;
}

export default function Card({ href, frontmatter, secHeading = true }: Props) {
  const { title, pubDatetime, description } = frontmatter;

  const headerProps = {
    // Only posts: a project can share a title with a post, and names must be unique
    style: pubDatetime ? { viewTransitionName: slugifyStr(title) } : undefined,
    className: "text-lg font-medium decoration-dashed hover:underline",
  };

  return (
    <li className="my-6">
      <a
        href={href}
        className="inline-block text-lg font-medium text-skin-accent decoration-dashed underline-offset-4 focus-visible:no-underline focus-visible:underline-offset-0"
      >
        {secHeading ? (
          <h2 {...headerProps}>{title}</h2>
        ) : (
          <h3 {...headerProps}>{title}</h3>
        )}
      </a>
      {pubDatetime ? (
        <Datetime datetime={pubDatetime} />
      ) : (
        <p className="text-sm italic opacity-80">Project</p>
      )}
      <p>{description}</p>
    </li>
  );
}
