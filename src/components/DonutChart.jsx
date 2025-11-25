import React from "react";

/** percent: 0~100 */
export default function DonutChart({ percent = 60, size = 160, stroke = 16 }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const dash = (percent / 100) * c;

  return (
    <svg width={size} height={size} aria-label="綠色消費比例圓環圖">
      <defs>
        <linearGradient id="donutGreen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#43B581" />
          <stop offset="100%" stopColor="#67d8a7" />
        </linearGradient>
      </defs>

      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="#eaf7ef"
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="url(#donutGreen)"
        strokeWidth={stroke}
        strokeDasharray={`${dash} ${c - dash}`}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="24"
        fontWeight="900"
        fill="#0f6f4a"
      >
        {percent}%
      </text>
      <text
        x="50%"
        y="64%"
        textAnchor="middle"
        fontSize="12"
        fill="#6b7280"
        fontWeight="700"
      >
        綠色消費占比
      </text>
    </svg>
  );
}