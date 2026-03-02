import { useState } from "react";
import { themes } from "./theme";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Overview from "./pages/Overview";
import Analytics from "./pages/Analytics";
import Reports from "./pages/Reports";
import Revenue from "./pages/Revenue";
import Customers from "./pages/Customers";
import Products from "./pages/Products";
import Integrations from "./pages/Integrations";
import Settings from "./pages/Settings";
import Profile from "./pages/Profile";

export default function App() {
  const [dark, setDark] = useState(false);
  const [activePage, setActivePage] = useState("overview");
  const [period, setPeriod] = useState("30d");
  const t = themes[dark ? "dark" : "light"];

  const pageMap = {
    overview:     <Overview     t={t} period={period} />,
    analytics:    <Analytics    t={t} />,
    reports:      <Reports      t={t} />,
    revenue:      <Revenue      t={t} />,
    customers:    <Customers    t={t} />,
    products:     <Products     t={t} />,
    integrations: <Integrations t={t} />,
    settings:     <Settings     t={t} dark={dark} setDark={setDark} />,
    profile:      <Profile      t={t} />,
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: t.bg, fontFamily: "'DM Sans', sans-serif", color: t.text, transition: "background 0.3s, color 0.3s" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${t.border}; border-radius: 4px; }
        input::placeholder { color: ${t.textMuted}; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(12px) } to { opacity:1; transform:translateY(0) } }
      `}</style>

      <Sidebar t={t} dark={dark} activePage={activePage} setActivePage={setActivePage} />

      <main style={{ marginLeft: 220, flex: 1, display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar t={t} dark={dark} setDark={setDark} activePage={activePage} period={period} setPeriod={setPeriod} />
        <div style={{ flex: 1, overflowY: "auto" }}>
          {pageMap[activePage]}
        </div>
      </main>
    </div>
  );
}