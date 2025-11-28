import React from "react";

export default function Button({ text, color = "gray", onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: color,
        color: "white",
        padding: "8px 16px",
        borderRadius: 6,
        border: "none",
        cursor: "pointer",
        fontSize: 14
      }}
    >
      {text}
    </button>
  );
}
