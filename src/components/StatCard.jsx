export default function StatCard({ label, value, delta, up, icon, color, t }) {
  const colorMap = {
    green: { border: t.greenMid, bg: t.greenLight, text: t.green },
    blue:  { border: "#5b9bd5",  bg: t.blueLight,  text: t.blue  },
    amber: { border: "#e6a817",  bg: t.amberLight, text: t.amber },
    red:   { border: "#e05c4b",  bg: t.redLight,   text: t.red   },
  };
  const c = colorMap[color];

  return (
    <div
      style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: "20px 22px", cursor: "pointer", position: "relative", overflow: "hidden", transition: "transform 0.2s, box-shadow 0.2s" }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = t.cardShadow; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)";   e.currentTarget.style.boxShadow = "none"; }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: c.border }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
        <span style={{ fontSize: 12, color: t.textMuted }}>{label}</span>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: c.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>{icon}</div>
      </div>
      <div style={{ fontSize: 26, fontWeight: 500, letterSpacing: -1, lineHeight: 1, marginBottom: 10, color: t.text }}>{value}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ fontSize: 11.5, fontWeight: 500, padding: "2px 8px", borderRadius: 20, background: up ? t.greenLight : t.redLight, color: up ? t.green : t.red }}>
          {up ? "↑" : "↓"} {delta}
        </span>
        <span style={{ fontSize: 11, color: t.textMuted }}>vs last month</span>
      </div>
    </div>
  );
}