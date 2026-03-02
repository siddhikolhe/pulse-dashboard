import { products } from "../data/mockData";

export default function Products({ t }) {
  return (
    <div style={{ padding: 28, animation: "fadeUp 0.3s ease" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 500, color: t.text, letterSpacing: -0.4 }}>Products</h2>
          <p style={{ fontSize: 13, color: t.textMuted, marginTop: 4 }}>Manage your subscription plans and pricing</p>
        </div>
        <button style={{ height: 36, padding: "0 16px", background: t.text, color: t.bg, border: "none", borderRadius: 8, fontSize: 12.5, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>+ New Plan</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
        {products.map((p, i) => (
          <div key={i}
            style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: 24, cursor: "pointer", transition: "transform 0.2s, box-shadow 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = t.cardShadow; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)";   e.currentTarget.style.boxShadow = "none"; }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: t.greenLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>📦</div>
              <span style={{ fontSize: 11, fontWeight: 500, padding: "2px 9px", borderRadius: 20, background: t.greenLight, color: t.green }}>Active</span>
            </div>
            <div style={{ fontSize: 16, fontWeight: 600, color: t.text, marginBottom: 4 }}>{p.name}</div>
            <div style={{ fontSize: 22, fontWeight: 500, color: t.greenMid, marginBottom: 12, letterSpacing: -0.5 }}>{p.price}</div>
            <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 14, borderTop: `1px solid ${t.border}` }}>
              <div>
                <div style={{ fontSize: 11, color: t.textMuted }}>Subscribers</div>
                <div style={{ fontSize: 15, fontWeight: 600, color: t.text }}>{p.subscribers}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 11, color: t.textMuted }}>MRR</div>
                <div style={{ fontSize: 15, fontWeight: 600, color: t.text }}>{p.mrr}</div>
              </div>
            </div>
            <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ flex: 1, height: 4, background: t.border, borderRadius: 2, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${Math.min(p.subscribers / 10, 100)}%`, background: t.greenMid, borderRadius: 2 }} />
              </div>
              <span style={{ fontSize: 11, color: t.green, fontWeight: 500 }}>↑ {p.growth}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}