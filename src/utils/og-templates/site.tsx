import { SITE } from "@config";
import { COLORS, FONT_STACK } from "./theme";

export default () => {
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
        <div
          style={{
            display: "flex",
            fontSize: 26,
            color: COLORS.muted,
          }}
        >
          ~/
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            flexGrow: 1,
            overflow: "hidden",
          }}
        >
          <p
            style={{
              fontSize: 96,
              fontWeight: 700,
              color: COLORS.heading,
              lineHeight: 1.15,
              margin: 0,
            }}
          >
            {SITE.title}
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
            {new URL(SITE.website).hostname}
          </p>
        </div>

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
