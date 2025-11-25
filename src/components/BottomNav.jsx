import React from "react";
import { NavLink } from "react-router-dom";

const items = [
  { to: "/", label: "首頁", icon: "🏠" },
  { to: "/analysis", label: "分析", icon: "📊" },
  { to: "/mission", label: "任務", icon: "🎯" },
  { to: "/rewards", label: "獎勵", icon: "🎁" },
];

export default function BottomNav() {
  return (
    <nav className="bottom-nav" role="navigation" aria-label="底部導覽">
      <div className="bottom-nav-inner">
        {items.map((it) => (
          <NavLink
            key={it.to}
            to={it.to}
            end={it.to === "/"}
            className={({ isActive }) =>
              `nav-item ${isActive ? "active" : ""}`
            }
            aria-label={it.label}
          >
            <div className="ni-ico">{it.icon}</div>
            <div>{it.label}</div>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}