import React, { useMemo, useState } from "react";

const rewards = [
  "咖啡折價券 ☕",
  "雙倍點數卡 ✨",
  "有機小點 🥨",
  "環保杯兌換券 🥤",
  "再抽一次 🎁",
  "校園店 9 折 🏫",
];

export default function SpinWheel() {
  const [angle, setAngle] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState("");

  const slices = useMemo(
    () =>
      rewards.map((t, i) => ({
        t,
        a0: (360 / rewards.length) * i,
        a1: (360 / rewards.length) * (i + 1),
      })),
    []
  );

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    setResult("");

    const target = Math.floor(Math.random() * rewards.length);
    const extra = 360 * 4; // 多轉幾圈
    const sliceAngle = 360 / rewards.length;
    const finalAngle =
      extra + (rewards.length - target) * sliceAngle - sliceAngle / 2;

    setAngle(finalAngle);

    setTimeout(() => {
      setSpinning(false);
      setResult(rewards[target]);
    }, 1400);
  };

  return (
    <div className="card">
      <div className="section-title">🎡 Eco Spin & Win</div>

      <div
        style={{
          width: 220,
          height: 220,
          margin: "8px auto 0",
          borderRadius: "50%",
          border: "10px solid #eaf7ef",
          position: "relative",
          transform: `rotate(${angle}deg)`,
          transition: "transform 1.4s cubic-bezier(.12,.7,.12,1)",
          background:
            "conic-gradient(#43B581 0 60deg, #FFC93C 60deg 120deg, #7adbb0 120deg 180deg, #ffe08b 180deg 240deg, #53c694 240deg 300deg, #ffcf54 300deg 360deg)",
        }}
        aria-label="轉盤"
      >
        {slices.map((s, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              inset: 0,
              display: "grid",
              placeItems: "center",
              transform: `rotate(${(s.a0 + s.a1) / 2}deg) translateY(-72px)`,
              fontSize: 12,
              fontWeight: 900,
              color: "#0f172a",
              textShadow: "0 1px 0 rgba(255,255,255,.6)",
              pointerEvents: "none",
            }}
          >
            {s.t}
          </div>
        ))}

        {/* 指針 */}
        <div
          style={{
            position: "absolute",
            top: -6,
            left: "50%",
            transform: "translateX(-50%)",
            width: 0,
            height: 0,
            borderLeft: "10px solid transparent",
            borderRight: "10px solid transparent",
            borderBottom: "18px solid #0f6f4a",
          }}
        />
      </div>

      <button
        className="btn btn-green mt12"
        onClick={spin}
        disabled={spinning}
        aria-busy={spinning}
      >
        {spinning ? "轉動中…" : "SPIN NOW"}
      </button>

      {result && (
        <div className="chip mt12" role="status">
          🎉 恭喜獲得：{result}
        </div>
      )}

      <div className="muted mt8">完成 3 個任務可獲得 1 次轉盤機會！</div>
    </div>
  );
}