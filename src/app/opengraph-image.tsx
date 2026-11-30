import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

import { SITE } from "@/lib/site";

export const alt = `${SITE.name} | ${SITE.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TAGS = ["Full Stack", "RPA", "AI Agents", "Integrations"];

export default async function OpengraphImage() {
  const avatar = await readFile(join(process.cwd(), "public", "avatar-kaua.png"));
  const avatarSrc = `data:image/png;base64,${avatar.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 56,
          padding: "0 80px",
          background: "linear-gradient(135deg, #0a0a0b 0%, #17171a 60%, #241a33 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={avatarSrc}
          alt=""
          width={420}
          height={280}
          style={{ borderRadius: 32, objectFit: "cover", border: "2px solid rgba(255,255,255,0.15)" }}
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 68, fontWeight: 800, letterSpacing: -2 }}>{SITE.name}</div>
          <div style={{ fontSize: 34, color: "rgba(255,255,255,0.75)" }}>{SITE.role}</div>
          <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
            {TAGS.map((tag) => (
              <div
                key={tag}
                style={{
                  fontSize: 22,
                  padding: "8px 18px",
                  borderRadius: 999,
                  border: "1px solid rgba(255,255,255,0.25)",
                  color: "rgba(255,255,255,0.85)",
                }}
              >
                {tag}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 24, color: "rgba(255,255,255,0.5)", marginTop: 16 }}>
            {SITE.url.replace("https://", "")}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
