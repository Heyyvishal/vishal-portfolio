import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export const alt =
  "Vishal S — Web developer and designer. Portfolio 2026, Chennai, India.";

export default async function OpengraphImage() {
  const anton = await readFile(join(process.cwd(), "public/fonts/anton-latin.ttf"));
  const archivo = await readFile(
    join(process.cwd(), "public/fonts/archivo-600-latin.ttf"),
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0b0a09",
          color: "#f3efe6",
          padding: "54px 64px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 620,
            height: 620,
            borderRadius: 620,
            backgroundColor: "#e5231b",
            right: -210,
            top: -240,
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
            zIndex: 2,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 10,
                backgroundColor: "#e5231b",
                display: "flex",
              }}
            />
            <span
              style={{
                fontFamily: "Archivo",
                fontSize: 19,
                letterSpacing: 4,
                textTransform: "uppercase",
                color: "rgba(243,239,230,0.6)",
                display: "flex",
              }}
            >
              Vishal S — Web developer
            </span>
          </div>
          <span
            style={{
              fontFamily: "Archivo",
              fontSize: 19,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "rgba(243,239,230,0.4)",
              display: "flex",
            }}
          >
            Portfolio / 2026
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            position: "relative",
            zIndex: 2,
          }}
        >
          <span
            style={{
              fontFamily: "Anton",
              fontSize: 182,
              lineHeight: 0.82,
              letterSpacing: -3,
              textTransform: "uppercase",
              display: "flex",
            }}
          >
            DEVELOPER
          </span>
          <span
            style={{
              fontFamily: "Anton",
              fontSize: 182,
              lineHeight: 0.82,
              letterSpacing: -3,
              textTransform: "uppercase",
              color: "#e5231b",
              display: "flex",
            }}
          >
            PORTFOLIO.
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(243,239,230,0.18)",
            paddingTop: 22,
            position: "relative",
            zIndex: 2,
          }}
        >
          <span
            style={{
              fontFamily: "Archivo",
              fontSize: 22,
              color: "rgba(243,239,230,0.65)",
              display: "flex",
            }}
          >
            Fast, expressive websites &amp; web applications.
          </span>
          <span
            style={{
              fontFamily: "Archivo",
              fontSize: 19,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "rgba(243,239,230,0.5)",
              display: "flex",
            }}
          >
            Chennai, India
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Anton",
          data: anton,
          style: "normal",
          weight: 400,
        },
        {
          name: "Archivo",
          data: archivo,
          style: "normal",
          weight: 600,
        },
      ],
    },
  );
}
