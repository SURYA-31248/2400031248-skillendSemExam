import React from "react";

export default function Input({ placeholder, type = "text" }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      style={{
        padding: 8,
        marginBottom: 10,
        width: 250,
        border: "1px solid #ccc",
        borderRadius: 6
      }}
    />
  );
}
