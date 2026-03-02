import { AreaChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import StatCard from "../components/StatCard";
import CustomTooltip from "../components/CustomTooltip";
import { revenueData, trafficData, topSources, activities } from "../data/mockData";

export default function Overview({ t }) {
  return (
    <div style={{ padding: 28, animation: "fadeUp 0.3s ease" }}>

      {/* Stat Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 24 }}>
        <StatCard t={t} label="Total Revenue" value="$84,320" delta="12.4%" up icon="💰" color="green" />
        <StatCard t={t} label="Active Users"  value="12,847"  delta="8.1%"  up icon="👥" color="blue"  />
        <StatCard t={t} label="Conversion Rate" value="3.68%" delta="0.3%" up={false} icon="🎯" color="amber" />
        <StatCard t={t} label="Churn Rate" value="2.14%" delta="0.5% better" up icon="📉" color="red" />
      </div>

      {/* Charts Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1.7fr 1fr", gap: 14, marginBottom: 24 }}>

        {/* Revenue Area Chart */}
        <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: "22px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 500, color: t.text }}>Revenue Overview</div>
              <div style={{ fontSize: 12, color: t.textMuted, marginTop: 2 }}>Monthly breakdown · Jan–Jun 2025</div>
            </div>
            <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <div style={{ width: 10, height: 2, background: t.greenMid, borderRadius: 2 }} />
                <span style={{ fontSize: 11, color: t.textMuted }}>Revenue</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <div style={{ width: 10, height: 2, background: t.border, borderRadius: 2 }} />
                <span style={{ fontSize: 11, color: t.textMuted }}>Target</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={t.greenMid} stopOpacity={0.15} />
                  <stop offset="95%" stopColor={t.greenMid} stopOpacity={0}    />
                </linearGradient>
              </defs>
              <CartesianGrid stroke={t.chartGrid} vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: t.textMuted }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: t.textMuted }} axisLine={false} tickLine={false} tickFormatter={v => `$${v / 1000}k`} />
              <Tooltip content={<CustomTooltip t={t} />} />
              <Area type="monotone" dataKey="revenue" stroke={t.greenMid} strokeWidth={2} fill="url(#revGrad)" dot={{ fill: t.surface, stroke: t.greenMid, strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
              <Line type="monotone" dataKey="target" stroke={t.border} strokeWidth={1.5} strokeDasharray="4 4" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Donut + Mini Metrics */}
        <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: "22px 24px" }}>
          <div style={{ fontSize: 14, fontWeight: 500, color: t.text, marginBottom: 4 }}>Traffic Sources</div>
          <div style={{ fontSize: 12, color: t.textMuted, marginBottom: 16 }}>Last 30 days</div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={trafficData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value" paddingAngle={2}>
                {trafficData.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
              <Tooltip formatter={v => `${v}%`} contentStyle={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 8, fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
            {trafficData.map((d, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: d.color, flexShrink: 0 }} />
                <span style={{ fontSize: 12, color: t.textSoft, flex: 1 }}>{d.name}</span>
                <span style={{ fontSize: 12, fontWeight: 500, color: t.text }}>{d.value}%</span>
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 14 }}>
            {[
              { l: "Avg. Session", v: "3m 42s", d: "↑ 11%",  up: true  },
              { l: "Bounce Rate",  v: "38.2%",  d: "↓ 2.1%", up: false },
            ].map((m, i) => (
              <div key={i} style={{ background: t.surface2, borderRadius: 8, padding: "10px 12px" }}>
                <div style={{ fontSize: 11, color: t.textMuted, marginBottom: 3 }}>{m.l}</div>
                <div style={{ fontSize: 16, fontWeight: 500, color: t.text }}>{m.v}</div>
                <div style={{ fontSize: 10.5, fontWeight: 500, color: m.up ? t.green : t.red }}>{m.d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 14 }}>

        {/* Top Sources Table */}
        <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: "22px 24px" }}>
          <div style={{ fontSize: 14, fontWeight: 500, color: t.text, marginBottom: 4 }}>Top Traffic Sources</div>
          <div style={{ fontSize: 12, color: t.textMuted, marginBottom: 18 }}>By sessions this month</div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                {["Source", "Sessions", "Share", "Change"].map((h, i) => (
                  <th key={h} style={{ fontSize: 11, fontWeight: 500, letterSpacing: 0.5, textTransform: "uppercase", color: t.textMuted, padding: "0 0 12px", textAlign: i === 0 ? "left" : "right", borderBottom: `1px solid ${t.border}` }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {topSources.map((s, i) => (
                <tr key={i}
                  onMouseEnter={e => e.currentTarget.style.background = t.surface2}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                  style={{ cursor: "pointer" }}
                >
                  <td style={{ padding: "11px 0", borderBottom: `1px solid ${t.border}` }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 28, height: 28, borderRadius: 7, background: t.surface2, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>{s.icon}</div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 500, color: t.text }}>{s.name}</div>
                        <div style={{ fontSize: 11, color: t.textMuted }}>{s.type}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "11px 0", textAlign: "right", fontSize: 13, color: t.text, borderBottom: `1px solid ${t.border}` }}>{s.sessions.toLocaleString()}</td>
                  <td style={{ padding: "11px 0", textAlign: "right", borderBottom: `1px solid ${t.border}` }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 7, justifyContent: "flex-end" }}>
                      <div style={{ width: 52, height: 4, background: t.border, borderRadius: 2, overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${s.share * 2}%`, background: t.greenMid, borderRadius: 2 }} />
                      </div>
                      <span style={{ fontSize: 12, color: t.textSoft }}>{s.share}%</span>
                    </div>
                  </td>
                  <td style={{ padding: "11px 0", textAlign: "right", borderBottom: `1px solid ${t.border}` }}>
                    <span style={{ fontSize: 11, fontWeight: 500, padding: "2px 8px", borderRadius: 20, background: s.up ? t.greenLight : t.redLight, color: s.up ? t.green : t.red }}>
                      {s.up ? "↑" : "↓"} {s.change}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Activity Feed */}
        <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: "22px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 500, color: t.text }}>Recent Activity</div>
              <div style={{ fontSize: 12, color: t.textMuted, marginTop: 2 }}>Live feed</div>
            </div>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: t.greenMid, boxShadow: `0 0 0 3px ${t.greenLight}` }} />
          </div>
          {activities.map((a, i) => (
            <div key={i} style={{ display: "flex", gap: 12, padding: "11px 0", borderBottom: i < activities.length - 1 ? `1px solid ${t.border}` : "none", alignItems: "flex-start" }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: a.color, flexShrink: 0, marginTop: 5 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, color: t.text }}><strong style={{ fontWeight: 500 }}>{a.title}</strong> — {a.sub}</div>
                <div style={{ fontSize: 11, color: t.textMuted, marginTop: 2 }}>{a.time} · {a.user}</div>
              </div>
              <div style={{ fontSize: 13, fontWeight: 500, flexShrink: 0, color: a.pos === true ? t.green : a.pos === false ? t.red : t.textMuted }}>{a.amount}</div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}