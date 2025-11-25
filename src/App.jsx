import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import BottomNav from "./components/BottomNav";
import GreenlifeHome from "./pages/greenlife";
import Analysis from "./pages/Analysis";
import MissionGame from "./pages/MissionGame";
import Rewards from "./pages/Rewards";

export default function App() {
  // ✅ 只有在 GitHub Pages(正式環境) 才用 /Finnix
  const basename = import.meta.env.PROD ? "/Finnix" : "/";

  return (
    <BrowserRouter basename="/Finnix">
      <div className="app-shell">
        <Routes>
          <Route path="/" element={<GreenlifeHome />} />
          <Route path="/analysis" element={<Analysis />} />
          <Route path="/mission" element={<MissionGame />} />
          <Route path="/rewards" element={<Rewards />} />
        </Routes>
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}
