import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "DevKit — Your privacy-focused developer workspace";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        padding: 80,
        background: "#09090b",
        color: "#ffffff",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 20,
        }}
      >
        <div
          style={{
            display: "flex",
            padding: 18,
            borderRadius: 20,
            background: "#8b5cf6",
            fontSize: 40,
            fontWeight: 700,
          }}
        >
          {"</>"}
        </div>

        <div
          style={{
            fontSize: 48,
            fontWeight: 700,
          }}
        >
          DevKit
        </div>
      </div>

      <div
        style={{
          marginTop: 48,
          fontSize: 64,
          fontWeight: 700,
        }}
      >
        Everything you need.
      </div>

      <div
        style={{
          fontSize: 64,
          fontWeight: 700,
          color: "#a78bfa",
        }}
      >
        Right in your browser.
      </div>

      <div
        style={{
          marginTop: 32,
          fontSize: 26,
          color: "#a1a1aa",
        }}
      >
        12 developer tools. No account required.
      </div>

      <div
        style={{
          marginTop: 48,
          fontSize: 22,
          color: "#34d399",
        }}
      >
        Free · Local processing · Privacy-focused
      </div>
    </div>,
    size,
  );
}
