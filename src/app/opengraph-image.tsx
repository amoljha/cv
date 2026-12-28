import { ImageResponse } from "next/og";
import { RESUME_DATA } from "../data/resume-data";

export const alt = `${RESUME_DATA.name} — ${RESUME_DATA.about}`;
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image() {
  // A temporary GitHub outage should not prevent a production build.
  const avatar = await fetch(RESUME_DATA.avatarUrl, {
    signal: AbortSignal.timeout(5000),
  })
    .then(async (response) => {
      const type = response.headers.get("content-type");
      if (!response.ok || !type?.startsWith("image/")) return null;
      const bytes = Buffer.from(await response.arrayBuffer());
      return `data:${type};base64,${bytes.toString("base64")}`;
    })
    .catch(() => null);

  return new ImageResponse(
    <div
      style={{
        background: "white",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: '"Inter"',
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        {avatar ? (
          // biome-ignore lint/performance/noImgElement: ImageResponse requires an img element
          <img
            src={avatar}
            alt={RESUME_DATA.name}
            width={150}
            height={150}
            style={{ borderRadius: "10%", marginBottom: "2rem" }}
          />
        ) : (
          <div style={{ fontSize: 72, marginBottom: "2rem" }}>
            {RESUME_DATA.initials}
          </div>
        )}
        <div
          style={{
            fontSize: "3rem",
            fontWeight: "bold",
            color: "#333",
            marginBottom: "1rem",
          }}
        >
          {RESUME_DATA.name}
        </div>
        <div
          style={{
            fontSize: "1.5rem",
            color: "#666",
            maxWidth: "600px",
            lineHeight: "1.4",
          }}
        >
          {RESUME_DATA.about}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: "2rem",
            gap: "1rem",
          }}
        >
          {RESUME_DATA.personalWebsiteUrl && (
            <div style={{ fontSize: "1rem", color: "#666" }}>
              {RESUME_DATA.personalWebsiteUrl}
            </div>
          )}
        </div>
      </div>
    </div>,
    {
      ...size,
    }
  );
}
