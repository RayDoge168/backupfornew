import React, { useMemo, useState } from "react";
import DonutChart from "../components/DonutChart";
import BarChart from "../components/BarChart";

const TX = [
  {
    icon: "☕",
    merchant: "Green Bean Café",
    time: "2023年10月26日 14:30",
    amount: 150,
    tags: ["環保杯", "植物奶", "低碳"],
    carbon: 0.5,
    discount: 5,
  },
  {
    icon: "🛒",
    merchant: "Local Organic Market",
    time: "2023年10月24日 18:10",
    amount: 420,
    tags: ["在地有機", "無塑包裝"],
    carbon: 0.9,
    discount: 0,
  },
  {
    icon: "🚆",
    merchant: "捷運/公車",
    time: "2023年10月21日 08:12",
    amount: 35,
    tags: ["低排放", "大眾運輸"],
    carbon: 0.12,
    discount: 0,
  },
];

export default function Analysis() {
  const [tab, setTab] = useState("summary");

  const ecoPercent = 65;

  const barData = useMemo(
    () => [
      { label: "飲食 Food", value: 78 },
      { label: "交通 Transport", value: 52 },
      { label: "能源 Energy", value: 36 },
      { label: "購物 Shopping", value: 64 },
    ],
    []
  );

  return (
    <div className="page" aria-label="綠色消費分析頁">
      <div className="header">
        <div className="h-title">你的綠色消費洞察</div>
      </div>

      {/* Tabs */}
      <div className="tabs" role="tablist" aria-label="分析分頁">
        <button
          className={`tab ${tab === "summary" ? "active" : ""}`}
          onClick={() => setTab("summary")}
          role="tab"
        >
          總覽
        </button>
        <button
          className={`tab ${tab === "details" ? "active" : ""}`}
          onClick={() => setTab("details")}
          role="tab"
        >
          明細
        </button>
        <button
          className={`tab ${tab === "ai" ? "active" : ""}`}
          onClick={() => setTab("ai")}
          role="tab"
        >
          AI 建議
        </button>
      </div>

      {tab === "summary" && (
        <>
          <div className="card mt12" style={{ textAlign: "center" }}>
            <DonutChart percent={ecoPercent} />
            <div className="row mt12" style={{ justifyContent: "center" }}>
              <span className="chip">🌿 綠色消費 {ecoPercent}%</span>
              <span className="chip yellow">🧾 一般消費 {100 - ecoPercent}%</span>
            </div>
          </div>

          <div className="card mt12">
            <div className="section-title">🤖 AI 洞察</div>
            <div style={{ fontWeight: 900 }}>
              你本月的外送支出增加了 35%。
            </div>
            <div className="muted mt8">
              建議試試附近的蔬食/在地咖啡廳 🌿，可降低碳足跡。
            </div>
          </div>

          <div className="row mt12">
            <div className="stat-card col">
              <div className="stat-num">3.2 kg</div>
              <div className="stat-label">已節省碳足跡</div>
            </div>
            <div className="stat-card col">
              <div className="stat-num">15 kWh</div>
              <div className="stat-label">已節省能源</div>
            </div>
          </div>
          <div className="row mt12">
            <div className="stat-card col">
              <div className="stat-num">1.4 棵</div>
              <div className="stat-label">等效植樹</div>
            </div>
            <div className="stat-card col">
              <div className="stat-num">+245 GP</div>
              <div className="stat-label">本月綠點獲得</div>
            </div>
          </div>

          <div className="mt12">
            <BarChart data={barData} />
          </div>

          <button
            className="btn btn-ghost mt12"
            onClick={() => setTab("ai")}
            style={{ width: "100%" }}
          >
            查看更多洞察 →
          </button>
        </>
      )}

      {tab === "details" && (
        <>
          <div className="card mt12">
            <div className="section-title">📑 交易明細</div>
            <div className="list mt8">
              {TX.map((t, i) => (
                <div className="tx-card" key={i}>
                  <div className="tx-ico">{t.icon}</div>
                  <div className="tx-main">
                    <div style={{ fontWeight: 900 }}>{t.merchant}</div>
                    <div className="muted mt8">{t.time}</div>
                    <div className="tags">
                      {t.tags.map((tg, k) => (
                        <span key={k} className="tag">
                          {tg}
                        </span>
                      ))}
                    </div>
                    <div className="caption mt8">
                      估算碳排：{t.carbon} kg CO2e
                      {t.discount > 0 && (
                        <> · 環保折扣：-NT${t.discount}</>
                      )}
                    </div>
                  </div>
                  <div className="tx-amt">NT${t.amount}</div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {tab === "ai" && (
        <>
          <div className="card mt12">
            <div className="section-title">🌟 AI 個人化建議</div>
            <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.9 }}>
              <li>外送次數偏高 → 建議每週至少 2 次改為到店蔬食。</li>
              <li>交通綠化可提升 → 可把短程改成步行或公車。</li>
              <li>購物時選 MIT/有機標章 → 綠色占比可再 +10%。</li>
            </ul>
          </div>

          <div className="card mt12">
            <div className="section-title">✅ 本週行動清單</div>
            <div className="chip mt8">☕ 使用環保杯 3 次</div>
            <div className="chip mt8">🚲 低碳通勤 2 天</div>
            <div className="chip mt8">🌿 蔬食一餐</div>
          </div>
        </>
      )}
    </div>
  );
}