import React, { useMemo, useState } from "react";

const DAILY_QUESTS = [
  { title: "使用環保杯 ☕", tip: "今天不拿一次性杯子" },
  { title: "走路/騎車通勤 🚲", tip: "8,000 步挑戰！" },
  { title: "自備購物袋 🛍️", tip: "拒絕塑膠袋" },
  { title: "蔬食一餐 🌿", tip: "少肉一餐減碳" },
];

const STORES = [
  {
    name: "Green Bean Café",
    dist: "0.6 km",
    badge: "植物奶友善",
    img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Local Organic Market",
    dist: "1.2 km",
    badge: "在地有機",
    img: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Eco Bottle Shop",
    dist: "0.9 km",
    badge: "MIT 環保",
    img: "https://images.squarespace-cdn.com/content/v1/66071d0598156072cb3d7f41/3277be70-e361-4d4e-8890-519092c956b2/homepage-mobile-1.jpg",
  },
];


const NEWS = [
  { title: "環境部推動循環杯計畫", desc: "本週起多家店家加入循環杯聯盟。" },
  { title: "校園綠色交通月", desc: "騎車/走路打卡可獲額外 GP 點數。" },
];

export default function greenlifeHome() {
  const [progress, setProgress] = useState(30);
  const quest = useMemo(
    () => DAILY_QUESTS[Math.floor(Math.random() * DAILY_QUESTS.length)],
    []
  );

  const onStart = () => {
    setProgress((p) => Math.min(100, p + 20));
  };

  return (
    <div className="page" aria-label="greenlife 首頁">
      {/* Header */}
      <div className="header">
        <div>
          <div className="h-title">Hello, 使用者! 🌱</div>
          <div className="muted">今天也一起綠生活吧</div>
        </div>
        <button className="icon-btn" aria-label="通知">
          🔔
        </button>
      </div>

      {/* Daily Quest */}
      <section className="card">
        <div className="section-title">🌿 今日綠色任務</div>
        <div style={{ fontWeight: 900, fontSize: 16 }}>{quest.title}</div>
        <div className="muted mt8">{quest.tip}</div>

        <div className="mt12 progress" aria-label="任務進度條">
          <span style={{ width: `${progress}%` }} />
        </div>

        <div className="row mt12">
          <button className="btn btn-green col" onClick={onStart}>
            開始任務
          </button>
          <button className="btn btn-ghost col" onClick={() => setProgress(0)}>
            重置
          </button>
        </div>
      </section>

      {/* Stores Carousel */}
      <section className="card mt12">
        <div className="section-title">🏪 推薦綠色店家</div>
        <div className="carousel" role="list">
          {STORES.map((s, i) => (
            <div className="store-card" key={i} role="listitem">
              <div className="store-imgWrap">
                <img className="store-img" src={s.img} alt={s.name} loading="lazy" />
                <span className="store-badge">✅ {s.badge}</span>
              </div>

              <div className="store-body">
                <div style={{ fontWeight: 900 }}>{s.name}</div>
                <div className="muted mt8">{s.dist} · 近你</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      

      {/* User Level */}
      <section className="card mt12">
        <div className="section-title">⭐ 你的等級</div>
        <div style={{ fontWeight: 900 }}>Green Beginner（綠生活新手）</div>
        <div className="muted mt8">再獲得 120 XP 升級</div>
        <div className="progress mt12">
          <span style={{ width: "55%" }} />
        </div>
      </section>

      {/* News */}
      <section className="card mt12">
        <div className="section-title">📰 最新綠色消息</div>
        <div style={{ display: "grid", gap: 10 }}>
          {NEWS.map((n, i) => (
            <div className="news-card" key={i}>
              <div className="news-dot" />
              <div>
                <div style={{ fontWeight: 900 }}>{n.title}</div>
                <div className="muted mt8">{n.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Floating button */}
      <button
        className="float-btn"
        onClick={() => alert("已加入 Google Maps（示意）")}
        aria-label="加入 Google Maps"
      >
        ＋ 加入 Google Maps
      </button>
    </div>
  );
}