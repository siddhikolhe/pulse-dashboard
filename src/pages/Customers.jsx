import { useState } from "react";
import { customers } from "../data/mockData";

export default function Customers({ t }) {
  const [search, setSearch] = useState("");
  const filtered = customers.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase())
  );
  const statusColor = {
    Active:  { bg: t.greenLight, text: t.green },
    Trial:   { bg: t.amberLight, text: t.amber },
    Churned: { bg: t.redLight,   text: t.red   },
  };

  return (
    <div style={{ padding: 28, animation: "fadeUp 0.3s ease" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 500, color: t.text, letterSpacing: -0.4 }}>Customers</h2>
          <p style={{ fontSize: 13, color: t.textMuted, marginTop: 4 }}>{customers.length} total customers</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search customers..."
            style={{ height: 36, padding: "0 14px", background: t.surface, border: `1px solid ${t.border}`, borderRadius: 8, fontSize: 13, color: t.text, outline: "none", width: 200, fontFamily: "inherit" }}
          />
          <button style={{ height: 36, padding: "0 16px", background: t.text, color: t.bg, border: "none", borderRadius: 8, fontSize: 12.5, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>+ Add Customer</button>
        </div>
      </div>

      <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: t.surface2 }}>
              {["Customer", "Plan", "Status", "MRR", "Joined", ""].map((h, i) => (
                <th key={i} style={{ fontSize: 11, fontWeight: 500, letterSpacing: 0.5, textTransform: "uppercase", color: t.textMuted, padding: "12px 20px", textAlign: "left", borderBottom: `1px solid ${t.border}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((c, i) => (
              <tr key={i} style={{ cursor: "pointer" }}
                onMouseEnter={e => e.currentTarget.style.background = t.surface2}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <td style={{ padding: "13px 20px", borderBottom: `1px solid ${t.border}` }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 34, height: 34, borderRadius: "50%", background: `linear-gradient(135deg, ${t.greenMid}, ${t.green})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600, color: "white", flexShrink: 0 }}>{c.avatar}</div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500, color: t.text }}>{c.name}</div>
                      <div style={{ fontSize: 11, color: t.textMuted }}>{c.email}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: "13px 20px", fontSize: 13, color: t.textSoft, borderBottom: `1px solid ${t.border}` }}>{c.plan}</td>
                <td style={{ padding: "13px 20px", borderBottom: `1px solid ${t.border}` }}>
                  <span style={{ fontSize: 11, fontWeight: 500, padding: "2px 9px", borderRadius: 20, background: statusColor[c.status]?.bg, color: statusColor[c.status]?.text }}>{c.status}</span>
                </td>
                <td style={{ padding: "13px 20px", fontSize: 13, fontWeight: 500, color: t.text, borderBottom: `1px solid ${t.border}` }}>{c.mrr}</td>
                <td style={{ padding: "13px 20px", fontSize: 13, color: t.textSoft, borderBottom: `1px solid ${t.border}` }}>{c.joined}</td>
                <td style={{ padding: "13px 20px", borderBottom: `1px solid ${t.border}` }}>
                  <button style={{ fontSize: 12, color: t.textMuted, background: t.surface2, border: `1px solid ${t.border}`, padding: "4px 12px", borderRadius: 6, cursor: "pointer", fontFamily: "inherit" }}>View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}