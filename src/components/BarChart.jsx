import React from "react";

export default function BarChart({ data = [] }) {
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="card" aria-label="每月綠色影響長條圖">
      <div className="section-title">📈 每月綠色影響</div>
      <div style={{ display: "grid", gap: 10 }}>
        {data.map((d) => {
          const w = Math.round((d.value / max) * 100);
          return (
            <div key={d.label}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div style={{ fontWeight: 800 }}>{d.label}</div>
                <div className="muted">{d.value}</div>
              </div>
              <div className="progress mt8">
                <span style={{ width: `${w}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}