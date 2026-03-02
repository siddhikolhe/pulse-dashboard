const integrations = [
  { icon: "📊", name: "Google Analytics", desc: "Track website traffic and user behaviour",        connected: true  },
  { icon: "💳", name: "Stripe",           desc: "Payment processing and subscription management", connected: true  },
  { icon: "📧", name: "Mailchimp",        desc: "Email marketing and campaign automation",         connected: true  },
  { icon: "💬", name: "Slack",            desc: "Team notifications and real-time alerts",         connected: false },
  { icon: "🔍", name: "Mixpanel",         desc: "Product analytics and event tracking",            connected: false },
  { icon: "🗃️", name: "HubSpot CRM",     desc: "Customer relationship management",               connected: false },
];

export default function Integrations({ t }) {
  return (
    <div style={{ padding: 28, animation: "fadeUp 0.3s ease" }}>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 500, color: t.text, letterSpacing: -0.4 }}>Integrations</h2>
        <p style={{ fontSize: 13, color: t.textMuted, marginTop: 4 }}>Connect your favourite tools and services</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
        {integrations.map((ig, i) => (
          <div key={i} style={{ background: t.surface, border: `1px solid ${ig.connected ? t.greenMid : t.border}`, borderRadius: 12, padding: 22 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: t.surface2, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{ig.icon}</div>
              <span style={{ fontSize: 11, fontWeight: 500, padding: "2px 9px", borderRadius: 20, background: ig.connected ? t.greenLight : t.surface2, color: ig.connected ? t.green : t.textMuted }}>{ig.connected ? "✓ Connected" : "Not connected"}</span>
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: t.text, marginBottom: 6 }}>{ig.name}</div>
            <div style={{ fontSize: 12, color: t.textMuted, lineHeight: 1.6, marginBottom: 16 }}>{ig.desc}</div>
            <button style={{ width: "100%", height: 34, background: ig.connected ? t.surface2 : t.text, color: ig.connected ? t.textSoft : t.bg, border: `1px solid ${t.border}`, borderRadius: 8, fontSize: 12.5, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>
              {ig.connected ? "Configure" : "Connect"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}