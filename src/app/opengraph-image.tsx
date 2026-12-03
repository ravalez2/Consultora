import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}: consultora SEO, GEO y AEO`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f4f5f3",
          color: "#17212e",
          padding: 80,
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
          <div style={{ width: 22, height: 50, background: "#17212e" }} />
          <div style={{ width: 22, height: 68, background: "#17212e" }} />
          <div style={{ width: 22, height: 86, background: "#2443c4" }} />
          <div style={{ marginLeft: 20, fontSize: 44, fontWeight: 700 }}>{site.name}</div>
        </div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.05, maxWidth: 950 }}>
          Que la IA te cite cuando tus clientes preguntan.
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#586271" }}>
          SEO, GEO y AEO en Chile
        </div>
      </div>
    ),
    size,
  );
}
