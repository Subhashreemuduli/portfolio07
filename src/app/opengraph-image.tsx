import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { seoTitle } from "@/lib/seo";

export const alt = seoTitle;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#07070f",
          color: "#f4f5fb",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
          }}
        >
          <div
            style={{
              width: "84px",
              height: "84px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "22px",
              background:
                "linear-gradient(135deg, #4f46e5 0%, #7c3aed 52%, #0891b2 100%)",
              color: "white",
              fontSize: 32,
              fontWeight: 700,
            }}
          >
            SM
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: "#a5b4fc",
            }}
          >
            Portfolio
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.1,
            }}
          >
            {profile.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 32,
              color: "#c7d2fe",
            }}
          >
            {profile.title}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 24,
            color: "#9b9cb3",
          }}
        >
          {profile.location} · React · Next.js · TypeScript
        </div>
      </div>
    ),
    size,
  );
}
