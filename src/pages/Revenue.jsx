import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import CustomTooltip from "../components/CustomTooltip";
import { revenueData, products } from "../data/mockData";

export default function Revenue({ t }) {
  const metrics = [
    { l: "MRR",                v: "$84,320", d: "↑ 12.4%" },
    { l: "ARR",                v: "$1.01M",  d: "↑ 12.4%" },
    { l: "Avg. Revenue / User",v: "$6.56",   d: "↑ 4.1%"  },
    { l: "Net Revenue Churn",  v: "−1.2%",   d: "↓ 0.3%"  },
  ];

  return (
    <div style={{ padding: 28, animation: "fadeUp 0.3s ease" }}>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 500, color: t.text, letterSpacing: -0.4 }}>Revenue</h2>
        <p style={{ fontSize: 13, color: t.textMuted, marginTop: 4 }}>MRR breakdown and subscription analytics</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 24 }}>
        {metrics.map((m, i) => (
          <div key={i} style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: "20px 22px" }}>
            <div style={{ fontSize: 12, color: t.textMuted, marginBottom: 8 }}>{m.l}</div>
            <div style={{ fontSize: 24, fontWeight: 500, letterSpacing: -0.8, color: t.text, marginBottom: 6 }}>{m.v}</div>
            <span style={{ fontSize: 11.5, fontWeight: 500, padding: "2px 8px", borderRadius: 20, background: t.greenLight, color: t.green }}>{m.d}</span>
          </div>
        ))}
      </div>

      <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: "22px 24px", marginBottom: 14 }}>
        <div style={{ fontSize: 14, fontWeight: 500, color: t.text, marginBottom: 4 }}>MRR Growth</div>
        <div style={{ fontSize: 12, color: t.textMuted, marginBottom: 20 }}>Jan – Jun 2025</div>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={revenueData}>
            <defs>
              <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor={t.greenMid} stopOpacity={0.2} />
                <stop offset="95%" stopColor={t.greenMid} stopOpacity={0}   />
              </linearGradient>
            </defs>
            <CartesianGrid stroke={t.chartGrid} vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: t.textMuted }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: t.textMuted }} axisLine={false} tickLine={false} tickFormatter={v => `$${v/1000}k`} />
            <Tooltip content={<CustomTooltip t={t} />} />
            <Area type="monotone" dataKey="revenue" stroke={t.greenMid} strokeWidth={2.5} fill="url(#mrrGrad)" dot={{ fill: t.surface, stroke: t.greenMid, strokeWidth: 2, r: 5 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, overflow: "hidden" }}>
        <div style={{ padding: "18px 24px", borderBottom: `1px solid ${t.border}`, fontSize: 14, fontWeight: 500, color: t.text }}>Plans Breakdown</div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: t.surface2 }}>
              {["Plan", "Price", "Subscribers", "MRR", "Growth"].map((h, i) => (
                <th key={i} style={{ fontSize: 11, fontWeight: 500, letterSpacing: 0.5, textTransform: "uppercase", color: t.textMuted, padding: "10px 20px", textAlign: i === 0 ? "left" : "right", borderBottom: `1px solid ${t.border}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map((p, i) => (
              <tr key={i}
                onMouseEnter={e => e.currentTarget.style.background = t.surface2}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <td style={{ padding: "13px 20px", fontWeight: 500, fontSize: 13, color: t.text, borderBottom: `1px solid ${t.border}` }}>{p.name}</td>
                <td style={{ padding: "13px 20px", fontSize: 13, color: t.textSoft, textAlign: "right", borderBottom: `1px solid ${t.border}` }}>{p.price}</td>
                <td style={{ padding: "13px 20px", fontSize: 13, color: t.text, textAlign: "right", borderBottom: `1px solid ${t.border}` }}>{p.subscribers}</td>
                <td style={{ padding: "13px 20px", fontSize: 13, fontWeight: 500, color: t.text, textAlign: "right", borderBottom: `1px solid ${t.border}` }}>{p.mrr}</td>
                <td style={{ padding: "13px 20px", textAlign: "right", borderBottom: `1px solid ${t.border}` }}>
                  <span style={{ fontSize: 11, fontWeight: 500, padding: "2px 9px", borderRadius: 20, background: t.greenLight, color: t.green }}>↑ {p.growth}%</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}