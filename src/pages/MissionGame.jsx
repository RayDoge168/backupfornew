import React, { useState } from "react";
import SpinWheel from "../components/SpinWheel";
import ScratchGrid from "../components/ScratchGrid";

const CATS = [
  { title: "綠色交通 🚆", desc: "步行、騎車、大眾運輸" },
  { title: "永續購物 🛍️", desc: "自備袋、少塑、在地選品" },
  { title: "節能生活 💡", desc: "省電、省水、減少浪費" },
];

const QUEST_POOL = [
  "走路去上課今天 +5 綠點",
  "帶環保杯買飲料 +5 綠點",
  "今日蔬食一餐 +8 綠點",
  "不用免洗餐具 +3 綠點",
];

export default function MissionGame() {
  const [tab, setTab] = useState("missions");
  const [dailyQuest, setDailyQuest] = useState("");
  const [streak, setStreak] = useState(7);

  const drawQuest = () => {
    const q = QUEST_POOL[Math.floor(Math.random() * QUEST_POOL.length)];
    setDailyQuest(q);
  };

  return (
    <div className="page" aria-label="任務與遊戲頁">
      <div className="header">
        <div className="h-title">任務 & 遊戲</div>
      </div>

      <div className="tabs" role="tablist">
        <button
          className={`tab ${tab === "missions" ? "active" : ""}`}
          onClick={() => setTab("missions")}
        >
          任務
        </button>
        <button
          className={`tab ${tab === "games" ? "active" : ""}`}
          onClick={() => setTab("games")}
        >
          遊戲
        </button>
      </div>

      {tab === "missions" && (
        <>
          {/* Categories */}
          <div className="mt12" style={{ display: "grid", gap: 10 }}>
            {CATS.map((c, i) => (
              <div className="card mission-card" key={i}>
                <div className="mission-ico">🌿</div>
                <div>
                  <div style={{ fontWeight: 900 }}>{c.title}</div>
                  <div className="muted mt8">{c.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Daily mission draw */}
          <div className="card mt12">
            <div className="section-title">🎯 今日任務卡</div>

            {!dailyQuest ? (
              <button className="btn btn-green mt8" onClick={drawQuest}>
                抽取今日任務
              </button>
            ) : (
              <>
                <div style={{ fontWeight: 900, fontSize: 16 }}>
                  {dailyQuest}
                </div>
                <div className="row mt12">
                  <button
                    className="btn btn-green col"
                    onClick={() => alert("已提交 GPS/照片（示意）")}
                  >
                    提交證明
                  </button>
                  <button className="btn btn-ghost col" onClick={drawQuest}>
                    再抽一次
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Streak */}
          <div className="streak mt12">
            <div>
              <div style={{ fontWeight: 900 }}>連續任務 {streak} 天 🔥</div>
              <div className="muted mt8">第 7 天可獲 streak 獎勵</div>
            </div>
            <button
              className="btn btn-ghost"
              onClick={() => setStreak((s) => s + 1)}
            >
              +1 天
            </button>
          </div>
        </>
      )}

      {tab === "games" && (
        <>
          <div className="mt12">
            <SpinWheel />
          </div>
          <div className="mt12">
            <ScratchGrid />
          </div>
        </>
      )}
    </div>
  );
}