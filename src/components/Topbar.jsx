export default function Topbar({ t, dark, setDark, activePage, period, setPeriod }) {
  const allPages = [
    { id: "overview", label: "Overview" }, { id: "analytics", label: "Analytics" },
    { id: "reports", label: "Reports" },   { id: "revenue", label: "Revenue" },
    { id: "customers", label: "Customers" },{ id: "products", label: "Products" },
    { id: "integrations", label: "Integrations" }, { id: "settings", label: "Settings" },
    { id: "profile", label: "Profile" },
  ];
  const pageTitle = allPages.find(p => p.id === activePage)?.label || "Overview";

  return (
    <header style={{ background: t.surface, borderBottom: `1px solid ${t.border}`, padding: "0 28px", height: 56, display: "flex", alignItems: "center", gap: 14, position: "sticky", top: 0, zIndex: 40, transition: "background 0.3s" }}>
      <span style={{ fontSize: 15, fontWeight: 500, color: t.text, letterSpacing: -0.2 }}>{pageTitle}</span>

      {activePage === "overview" && (
        <div style={{ display: "flex", gap: 2, marginLeft: 8 }}>
          {["7d", "30d", "90d", "1y"].map(p => (
            <button key={p} onClick={() => setPeriod(p)} style={{ fontSize: 12, padding: "4px 12px", borderRadius: 6, border: "none", background: period === p ? t.text : "transparent", color: period === p ? (dark ? "#0f0f0e" : "white") : t.textMuted, cursor: "pointer", fontFamily: "inherit", transition: "all 0.15s" }}>{p}</button>
          ))}
        </div>
      )}

      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
        <button onClick={() => setDark(!dark)} title="Toggle dark mode"
          style={{ width: 36, height: 36, borderRadius: 8, border: `1px solid ${t.border}`, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 16 }}
          onMouseEnter={e => e.currentTarget.style.background = t.surface2}
          onMouseLeave={e => e.currentTarget.style.background = "transparent"}
        >{dark ? "☀️" : "🌙"}</button>

        <button style={{ width: 36, height: 36, borderRadius: 8, border: `1px solid ${t.border}`, background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", position: "relative" }}
          onMouseEnter={e => e.currentTarget.style.background = t.surface2}
          onMouseLeave={e => e.currentTarget.style.background = "transparent"}
        >
          <span style={{ fontSize: 16 }}>🔔</span>
          <span style={{ position: "absolute", top: 7, right: 7, width: 6, height: 6, borderRadius: "50%", background: t.red, border: `1.5px solid ${t.surface}` }} />
        </button>

        <button style={{ height: 36, padding: "0 16px", background: t.text, color: dark ? "#0f0f0e" : "white", border: "none", borderRadius: 8, fontSize: 12.5, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>
          + New Report
        </button>
      </div>
    </header>
  );
}