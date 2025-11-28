import React from "react";

export default function Card({ children, background = "#f5f5f5", padding = 15 }) {
  return (
    <div
      style={{
        background,
        padding,
        borderRadius: 10,
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        display: "inline-block"
      }}
    >
      {children}
    </div>
  );
}
