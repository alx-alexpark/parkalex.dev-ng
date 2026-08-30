import type { CollectionEntry } from "astro:content";
import { COLORS, FONT_STACK, titleFontSize } from "./theme";

export default (post: CollectionEntry<"blog">) => {
  const { title, pubDatetime, tags } = post.data;

  const date = pubDatetime.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });

  return (
    <div
      style={{
        background: COLORS.fill,
        color: COLORS.base,
        fontFamily: FONT_STACK,
        width: "100%",
        height: "100%",
        display: "flex",
      }}
    >
      {/* accent rail, echoing the site's yellow */}
      <div
        style={{
          display: "flex",
          width: "16px",
          height: "100%",
          background: COLORS.accent,
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          width: "100%",
          height: "100%",
        }}
      >
        {/* ===== top meta row ===== */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            fontSize: 26,
            color: COLORS.muted,
          }}
        >
          <span>{date}</span>
          <div style={{ display: "flex", gap: "18px" }}>
            {tags.slice(0, 3).map(tag => (
              <span key={tag} style={{ color: COLORS.border }}>
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* ===== title + wordmark ===== */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            flexGrow: 1,
            paddingTop: "24px",
            paddingBottom: "24px",
            overflow: "hidden",
          }}
        >
          <p
            style={{
              fontSize: titleFontSize(title),
              fontWeight: 700,
              color: COLORS.accent,
              lineHeight: 1.15,
              margin: 0,
              maxHeight: "340px",
              overflow: "hidden",
            }}
          >
            {title}
          </p>
          <p
            style={{
              display: "flex",
              fontSize: 30,
              color: COLORS.base,
              marginTop: "28px",
              marginBottom: 0,
              paddingBottom: "6px",
              borderBottom: `2px dashed ${COLORS.border}`,
              alignSelf: "flex-start",
            }}
          >
            parkalex.dev
          </p>
        </div>

        {/* ===== bottom rule ===== */}
        <div
          style={{
            display: "flex",
            width: "100%",
            height: "2px",
            background: COLORS.card,
          }}
        />
      </div>
    </div>
  );
};
