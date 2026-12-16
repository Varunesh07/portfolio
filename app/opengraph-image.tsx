import { ImageResponse } from "next/og";
import { name, role } from "../data/profile";
export const alt = name + " — " + role;
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        padding: 96,
        background: "#0a192f",
        color: "#ccd6f6",
        fontSize: 68,
      }}
    >
      {name}
      <div style={{ fontSize: 36, color: "#64ffda", marginTop: 24 }}>
        {role}
      </div>
    </div>,
  );
}
