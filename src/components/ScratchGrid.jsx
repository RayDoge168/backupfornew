import React, { useState } from "react";

export default function ScratchGrid() {
  const [open, setOpen] = useState(Array(9).fill(false));

  const toggle = (i) => {
    setOpen((prev) => {
      const n = [...prev];
      n[i] = !n[i];
      return n;
    });
  };

  return (
    <div className="card">
      <div className="section-title">🟩 Green Scratch Challenge</div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: 8,
          marginTop: 8,
        }}
      >
        {open.map((v, i) => (
          <button
            key={i}
            onClick={() => toggle(i)}
            className="btn"
            style={{
              height: 70,
              borderRadius: 14,
              background: v ? "#fff" : "#cfeedd",
              border: "1px dashed #9adbbf",
              fontWeight: 900,
              color: "#0f6f4a",
            }}
          >
            {v ? "🎁" : "刮開"}
          </button>
        ))}
      </div>
      <div className="muted mt8">（示意）實際版可改成手勢/滑動刮開。</div>
    </div>
  );
}