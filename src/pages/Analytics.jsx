import { BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import CustomTooltip from "../components/CustomTooltip";
import { revenueData, weeklyData } from "../data/mockData";

export default function Analytics({ t }) {
  const metrics = [
    { l: "Page Views",       v: "284,320", d: "↑ 18%",   up: true  },
    { l: "Unique Visitors",  v: "48,920",  d: "↑ 9.4%",  up: true  },
    { l: "Avg. Session Time",v: "3m 42s",  d: "↑ 11%",   up: true  },
    { l: "Pages / Session",  v: "4.7",     d: "↑ 5%",    up: true  },
    { l: "New vs Returning", v: "62 / 38%",d: "Stable",  up: null  },
    { l: "Mobile Users",     v: "58.2%",   d: "↑ 3.1%",  up: true  },
  ];

  return (
    <div style={{ padding: 28, animation: "fadeUp 0.3s ease" }}>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 500, color: t.text, letterSpacing: -0.4 }}>Analytics</h2>
        <p style={{ fontSize: 13, color: t.textMuted, marginTop: 4 }}>Detailed breakdown of user behaviour and performance</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 24 }}>
        {metrics.map((m, i) => (
          <div key={i} style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: "20px 22px" }}>
            <div style={{ fontSize: 12, color: t.textMuted, marginBottom: 8 }}>{m.l}</div>
            <div style={{ fontSize: 24, fontWeight: 500, letterSpacing: -0.8, color: t.text, marginBottom: 6 }}>{m.v}</div>
            <span style={{ fontSize: 11.5, fontWeight: 500, padding: "2px 8px", borderRadius: 20, background: m.up === true ? t.greenLight : m.up === false ? t.redLight : t.surface2, color: m.up === true ? t.green : m.up === false ? t.red : t.textMuted }}>{m.d}</span>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: "22px 24px" }}>
          <div style={{ fontSize: 14, fontWeight: 500, color: t.text, marginBottom: 4 }}>Weekly Sessions</div>
          <div style={{ fontSize: 12, color: t.textMuted, marginBottom: 20 }}>Sessions vs Conversions</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklyData} barGap={4}>
              <CartesianGrid stroke={t.chartGrid} vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: t.textMuted }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: t.textMuted }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip t={t} />} />
              <Bar dataKey="sessions"    fill={t.greenMid} radius={[4,4,0,0]} opacity={0.85} />
              <Bar dataKey="conversions" fill={t.blue}     radius={[4,4,0,0]} opacity={0.7}  />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: "22px 24px" }}>
          <div style={{ fontSize: 14, fontWeight: 500, color: t.text, marginBottom: 4 }}>User Growth</div>
          <div style={{ fontSize: 12, color: t.textMuted, marginBottom: 20 }}>Monthly active users</div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="ugGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#5b9bd5" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#5b9bd5" stopOpacity={0}   />
                </linearGradient>
              </defs>
              <CartesianGrid stroke={t.chartGrid} vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: t.textMuted }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: t.textMuted }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip t={t} />} />
              <Area type="monotone" dataKey="users" stroke="#5b9bd5" strokeWidth={2} fill="url(#ugGrad)" dot={{ fill: t.surface, stroke: "#5b9bd5", strokeWidth: 2, r: 4 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}