export default function Settings({ t, dark, setDark }) {
  const sections = [
    { title: "Appearance", items: [
      { label: "Dark Mode",    desc: "Switch between light and dark theme", toggle: true,  value: dark,  action: () => setDark(!dark) },
      { label: "Compact View", desc: "Reduce padding and spacing",          toggle: true,  value: false, action: () => {} },
    ]},
    { title: "Notifications", items: [
      { label: "Email Alerts", desc: "Receive daily digest emails",     toggle: true, value: true,  action: () => {} },
      { label: "Slack Alerts", desc: "Send alerts to Slack channel",    toggle: true, value: false, action: () => {} },
    ]},
    { title: "Data & Privacy", items: [
      { label: "Data Export",    desc: "Download all your data as CSV",          toggle: false, danger: false, action: () => {} },
      { label: "Delete Account", desc: "Permanently delete this workspace",      toggle: false, danger: true,  action: () => {} },
    ]},
    { title: "Billing", items: [
      { label: "Current Plan",    desc: "Pro — $49/month",      toggle: false, action: () => {} },
      { label: "Payment Method",  desc: "Visa ending in 4242",  toggle: false, action: () => {} },
    ]},
  ];

  return (
    <div style={{ padding: 28, animation: "fadeUp 0.3s ease" }}>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 500, color: t.text, letterSpacing: -0.4 }}>Settings</h2>
        <p style={{ fontSize: 13, color: t.textMuted, marginTop: 4 }}>Manage your workspace preferences</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {sections.map((section, si) => (
          <div key={si} style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, overflow: "hidden" }}>
            <div style={{ padding: "16px 22px", borderBottom: `1px solid ${t.border}`, fontSize: 13, fontWeight: 600, color: t.text }}>{section.title}</div>
            {section.items.map((item, ii) => (
              <div key={ii} style={{ padding: "16px 22px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: ii < section.items.length - 1 ? `1px solid ${t.border}` : "none" }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: item.danger ? t.red : t.text }}>{item.label}</div>
                  <div style={{ fontSize: 12, color: t.textMuted, marginTop: 2 }}>{item.desc}</div>
                </div>
                {item.toggle ? (
                  <div onClick={item.action} style={{ width: 40, height: 22, borderRadius: 11, background: item.value ? t.greenMid : t.border, cursor: "pointer", position: "relative", transition: "background 0.2s", flexShrink: 0 }}>
                    <div style={{ position: "absolute", top: 3, left: item.value ? 21 : 3, width: 16, height: 16, borderRadius: "50%", background: "white", transition: "left 0.2s", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }} />
                  </div>
                ) : (
                  <button style={{ fontSize: 12, color: item.danger ? t.red : t.textMuted, background: item.danger ? t.redLight : t.surface2, border: `1px solid ${item.danger ? t.red : t.border}`, padding: "5px 14px", borderRadius: 6, cursor: "pointer", fontFamily: "inherit", flexShrink: 0 }}>
                    {item.danger ? "Delete" : "Manage"}
                  </button>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}