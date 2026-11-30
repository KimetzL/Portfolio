import { ImageResponse } from "next/og";

export const alt =
  "Kimetz Loroño — Científico, Analista e Ingeniero de Datos | IT y Sistemas";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

const TECH_BADGES = [
  "Python",
  "Power BI",
  "ETL",
  "Docker",
  "Linux",
  "Cybersecurity",
];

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
          padding: "56px 68px",
          backgroundColor: "#09090b",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(255, 255, 255, 0.08) 0%, transparent 45%), radial-gradient(circle at 15% 85%, rgba(255, 255, 255, 0.05) 0%, transparent 40%)",
          color: "#fafafa",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Subtle border frame */}
        <div
          style={{
            position: "absolute",
            inset: "20px",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: "20px",
            display: "flex",
          }}
        />

        {/* Top bar: Geometric logo + Availability pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <svg
              width="52"
              height="52"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="1"
                y="1"
                width="46"
                height="46"
                rx="10"
                fill="#09090b"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="2"
              />
              <path
                d="M14 9V39H20V27H25C27.5 27 29 28.5 29 31V39H35V30.5C35 26.8 33 24.4 29.8 23.6C32.2 22.8 33.5 20.8 33.5 18V16H27.5V18.5C27.5 20.4 26.3 21.5 24.2 21.5H20V9H14Z"
                fill="#09090b"
                stroke="#ffffff"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
            </svg>
            <span
              style={{
                fontSize: "20px",
                fontWeight: 600,
                letterSpacing: "0.08em",
                color: "#a1a1aa",
                textTransform: "uppercase",
              }}
            >
              Portfolio
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px 18px",
              borderRadius: "9999px",
              backgroundColor: "rgba(16, 185, 129, 0.12)",
              border: "1px solid rgba(16, 185, 129, 0.3)",
              color: "#34d399",
              fontSize: "18px",
              fontWeight: 500,
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                backgroundColor: "#10b981",
                display: "flex",
              }}
            />
            Available for Projects
          </div>
        </div>

        {/* Center: Name & Role */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            marginTop: "12px",
          }}
        >
          <div
            style={{
              fontSize: "76px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#ffffff",
              display: "flex",
            }}
          >
            Kimetz Loroño
          </div>
          <div
            style={{
              fontSize: "30px",
              fontWeight: 500,
              color: "#d4d4d8",
              lineHeight: 1.3,
              display: "flex",
            }}
          >
            Data Scientist · Analyst · Engineer | IT & Systems
          </div>
        </div>

        {/* Bottom: Tech stack badges + Domain */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            {TECH_BADGES.map((tech) => (
              <div
                key={tech}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "8px 18px",
                  borderRadius: "10px",
                  backgroundColor: "rgba(255, 255, 255, 0.06)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  color: "#e4e4e7",
                  fontSize: "19px",
                  fontWeight: 500,
                }}
              >
                {tech}
              </div>
            ))}
          </div>

          <div
            style={{
              fontSize: "20px",
              color: "#71717a",
              fontWeight: 500,
              display: "flex",
            }}
          >
            kimetz-portfolio.vercel.app
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
