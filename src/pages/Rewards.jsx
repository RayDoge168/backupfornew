import React, { useState } from "react";

const CATS = ["咖啡店", "環保商店", "校園店"];
const PRODUCTS = [
  {
    cat: "咖啡店",
    name: "燕麥拿鐵兌換券",
    pts: 300,
    eco: "Eco Label · 植物奶",
  },
  {
    cat: "環保商店",
    name: "不鏽鋼環保杯",
    pts: 1200,
    eco: "MIT Smile · 無塑",
  },
  {
    cat: "校園店",
    name: "綠色餐盒折價券",
    pts: 220,
    eco: "CAS · 校園合作",
  },
  {
    cat: "環保商店",
    name: "竹纖維牙刷組",
    pts: 450,
    eco: "Organic · 可分解",
  },
];

export default function Rewards() {
  const [cat, setCat] = useState("咖啡店");
  const balance = 2450;

  const filtered = PRODUCTS.filter((p) => p.cat === cat);

  return (
    <div className="page" aria-label="獎勵兌換頁">
      <div className="header">
        <div className="h-title">兌換你的綠點</div>
      </div>

      {/* Balance */}
      <div className="card">
        <div className="section-title">💰 目前綠點</div>
        <div style={{ fontWeight: 900, fontSize: 18 }}>
          {balance.toLocaleString()} pts = NT${(balance / 100).toFixed(1)}
        </div>
        <div className="muted mt8">持續完成任務可累積更多！</div>
      </div>

      {/* Promo */}
      <div className="card mt12" style={{ background: "#fff7df" }}>
        <div style={{ fontWeight: 900 }}>本週活動 🎉</div>
        <div className="muted mt8">環保水瓶兌換點數雙倍回饋！</div>
      </div>

      {/* Category chips */}
      <div className="mt12 row" style={{ flexWrap: "wrap" }}>
        {CATS.map((c) => (
          <button
            key={c}
            className="btn"
            onClick={() => setCat(c)}
            style={{
              background: c === cat ? "var(--green)" : "#fff",
              color: c === cat ? "#fff" : "var(--green)",
              border: "1px solid var(--ring)",
              marginRight: 6,
              marginBottom: 6,
              fontWeight: 900,
            }}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Product grid */}
      <div className="reward-grid mt12">
        {filtered.map((p, i) => (
          <div className="reward-card" key={i}>
            <div className="reward-img" />
            <div className="reward-body">
              <div style={{ fontWeight: 900 }}>{p.name}</div>
              <div className="muted mt8">{p.pts} pts</div>
              <div className="eco-icons mt8">✅ {p.eco}</div>
              <button
                className="btn btn-green mt12"
                onClick={() => alert("兌換成功（示意）")}
                style={{ width: "100%" }}
              >
                立即兌換
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}