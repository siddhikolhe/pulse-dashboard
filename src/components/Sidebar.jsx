export default function Sidebar({ t, dark, activePage, setActivePage }) {
  const navItems = [
    { id: "overview",      label: "Overview",     icon: "⊞", badge: null },
    { id: "analytics",     label: "Analytics",    icon: "↗", badge: null },
    { id: "reports",       label: "Reports",      icon: "⏱", badge: "3"  },
    { id: "revenue",       label: "Revenue",      icon: "◈", badge: null },
  ];
  const manageItems = [
    { id: "customers",     label: "Customers",    icon: "◎", badge: null },
    { id: "products",      label: "Products",     icon: "⬡", badge: null },
    { id: "integrations",  label: "Integrations", icon: "⊕", badge: null },
  ];
  const accountItems = [
    { id: "profile",       label: "Profile",      icon: "◉", badge: null },
    { id: "settings",      label: "Settings",     icon: "✦", badge: null },
  ];

  const NavItem = ({ item }) => (
    <div
      onClick={() => setActivePage(item.id)}
      style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 10px", borderRadius: 8, cursor: "pointer", fontSize: 13.5, fontWeight: activePage === item.id ? 500 : 400, background: activePage === item.id ? t.accent : "transparent", color: activePage === item.id ? (dark ? "#0f0f0e" : "white") : t.textSoft, transition: "all 0.15s", marginBottom: 1 }}
      onMouseEnter={e => { if (activePage !== item.id) e.currentTarget.style.background = t.surface2; }}
      onMouseLeave={e => { if (activePage !== item.id) e.currentTarget.style.background = "transparent"; }}
    >
      <span style={{ fontSize: 14, opacity: activePage === item.id ? 1 : 0.6 }}>{item.icon}</span>
      <span>{item.label}</span>
      {item.badge && (
        <span style={{ marginLeft: "auto", fontSize: 10, fontWeight: 600, padding: "1px 6px", borderRadius: 10, background: t.redLight, color: t.red }}>{item.badge}</span>
      )}
    </div>
  );

  const SectionLabel = ({ label, top }) => (
    <div style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: t.textMuted, padding: `${top || 4}px 8px 8px` }}>{label}</div>
  );

  return (
    <aside style={{ width: 220, background: t.sidebarBg, borderRight: `1px solid ${t.border}`, display: "flex", flexDirection: "column", position: "fixed", top: 0, left: 0, bottom: 0, zIndex: 50, transition: "background 0.3s, border-color 0.3s" }}>
      {/* Logo */}
      <div style={{ padding: "22px 20px 18px", display: "flex", alignItems: "center", gap: 10, borderBottom: `1px solid ${t.border}`, marginBottom: 12 }}>
        <div style={{ width: 30, height: 30, borderRadius: 8, background: t.greenMid, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8.5L6.5 12L13 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <span style={{ fontSize: 16, fontWeight: 600, letterSpacing: -0.3, color: t.text }}>Pulse</span>
        <span style={{ fontSize: 9, fontWeight: 600, letterSpacing: 1, background: t.greenLight, color: t.green, padding: "2px 6px", borderRadius: 4, textTransform: "uppercase", marginLeft: "auto" }}>Pro</span>
      </div>

      {/* Nav Links */}
      <div style={{ padding: "0 12px", flex: 1, overflowY: "auto" }}>
        <SectionLabel label="Main" />
        {navItems.map(item => <NavItem key={item.id} item={item} />)}

        <SectionLabel label="Manage" top={16} />
        {manageItems.map(item => <NavItem key={item.id} item={item} />)}

        <SectionLabel label="Account" top={16} />
        {accountItems.map(item => <NavItem key={item.id} item={item} />)}
      </div>

      {/* User Row */}
      <div style={{ padding: "12px", borderTop: `1px solid ${t.border}` }}>
        <div
          onClick={() => setActivePage("profile")}
          style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 10px", borderRadius: 8, cursor: "pointer", transition: "background 0.15s" }}
          onMouseEnter={e => e.currentTarget.style.background = t.surface2}
          onMouseLeave={e => e.currentTarget.style.background = "transparent"}
        >
          <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&auto=format&fit=crop&crop=face" alt="User" style={{ width: 30, height: 30, borderRadius: "50%", objectFit: "cover", flexShrink: 0 }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: t.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Aryan Kulkarni</div>
            <div style={{ fontSize: 11, color: t.textMuted }}>Admin</div>
          </div>
          <span style={{ fontSize: 10, color: t.textMuted }}>⌄</span>
        </div>
      </div>
    </aside>
  );
}