import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Capt'n – Dein Coach. Immer an Bord.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const [icon, phone] = await Promise.all([
    readFile(join(process.cwd(), "app/icon.png")),
    readFile(join(process.cwd(), "assets/og-phone.png")),
  ]);
  const src = (buf: Buffer) => `data:image/png;base64,${buf.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background:
            "radial-gradient(760px 480px at 18% 8%, rgba(36,158,168,0.22), transparent 64%), radial-gradient(620px 440px at 88% 14%, rgba(112,102,204,0.16), transparent 64%), #F6F6F3",
          fontFamily: "system-ui, sans-serif",
          color: "#111317",
          padding: "64px 76px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <img
              src={src(icon)}
              width={64}
              height={64}
              style={{ borderRadius: 16, boxShadow: "0 8px 20px rgba(17,19,23,0.12)" }}
              alt=""
            />
            <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -1 }}>Capt&apos;n</div>
          </div>
          <div style={{ marginTop: 36, fontSize: 74, fontWeight: 700, lineHeight: 1.04, letterSpacing: -2.5 }}>
            Dein Coach.
          </div>
          <div
            style={{
              fontSize: 74,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: -2.5,
              color: "#057A66",
            }}
          >
            Immer an Bord.
          </div>
          <div style={{ marginTop: 26, fontSize: 25, color: "#525761", maxWidth: 560, lineHeight: 1.4 }}>
            KI-Personal-Trainer für Training, Ernährung &amp; Fortschritt – für iPhone, iPhone Duo und Apple Watch.
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              padding: 10,
              borderRadius: 47,
              border: "2px solid #9A9892",
              background: "#0B0C10",
              boxShadow: "0 30px 60px rgba(17,19,23,0.24)",
              marginTop: 150,
            }}
          >
            <img
              src={src(phone)}
              width={294}
              height={638}
              style={{ borderRadius: 35 }}
              alt=""
            />
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
