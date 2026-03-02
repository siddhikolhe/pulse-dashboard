export default function Profile({ t }) {
  return (
    <div style={{ padding: 28, animation: "fadeUp 0.3s ease" }}>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 500, color: t.text, letterSpacing: -0.4 }}>Profile</h2>
        <p style={{ fontSize: 13, color: t.textMuted, marginTop: 4 }}>Manage your personal information</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 14 }}>

        {/* Avatar Card */}
        <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: 28, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
          <div style={{ position: "relative", marginBottom: 16 }}>
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&auto=format&fit=crop&crop=face" alt="Profile" style={{ width: 96, height: 96, borderRadius: "50%", objectFit: "cover", border: `3px solid ${t.greenMid}` }} />
            <div style={{ position: "absolute", bottom: 2, right: 2, width: 20, height: 20, borderRadius: "50%", background: t.greenMid, border: `2px solid ${t.surface}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "white", cursor: "pointer" }}>✎</div>
          </div>
          <div style={{ fontSize: 17, fontWeight: 600, color: t.text, marginBottom: 4 }}>Aryan Kulkarni</div>
          <div style={{ fontSize: 12, color: t.textMuted, marginBottom: 4 }}>aryan@verdure.studio</div>
          <div style={{ fontSize: 12, fontWeight: 500, padding: "3px 10px", borderRadius: 20, background: t.greenLight, color: t.green, marginBottom: 20 }}>Admin</div>
          <div style={{ width: "100%", paddingTop: 16, borderTop: `1px solid ${t.border}` }}>
            {[
              { l: "Member Since", v: "Jan 2024"        },
              { l: "Last Login",   v: "Today, 9:41 AM"  },
              { l: "Location",     v: "Mumbai, India"   },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <span style={{ fontSize: 12, color: t.textMuted }}>{item.l}</span>
                <span style={{ fontSize: 12, fontWeight: 500, color: t.text }}>{item.v}</span>
              </div>
            ))}
          </div>
          <button style={{ width: "100%", height: 36, background: t.surface2, color: t.textSoft, border: `1px solid ${t.border}`, borderRadius: 8, fontSize: 12.5, fontWeight: 500, cursor: "pointer", marginTop: 8, fontFamily: "inherit" }}>Change Photo</button>
        </div>

        {/* Info Panel */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: "22px 24px" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: t.text, marginBottom: 20 }}>Personal Information</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {[
                { l: "First Name",     v: "Aryan"               },
                { l: "Last Name",      v: "Kulkarni"             },
                { l: "Email Address",  v: "aryan@verdure.studio" },
                { l: "Phone",          v: "+91 98765 43210"      },
                { l: "Company",        v: "Verdure Studio"       },
                { l: "Job Title",      v: "UI/UX Designer"       },
              ].map((f, i) => (
                <div key={i}>
                  <label style={{ fontSize: 11, fontWeight: 500, letterSpacing: 0.5, textTransform: "uppercase", color: t.textMuted, display: "block", marginBottom: 6 }}>{f.l}</label>
                  <input defaultValue={f.v} style={{ width: "100%", height: 38, padding: "0 12px", background: t.surface2, border: `1px solid ${t.border}`, borderRadius: 8, fontSize: 13, color: t.text, outline: "none", fontFamily: "inherit" }} />
                </div>
              ))}
            </div>
            <div style={{ marginTop: 14 }}>
              <label style={{ fontSize: 11, fontWeight: 500, letterSpacing: 0.5, textTransform: "uppercase", color: t.textMuted, display: "block", marginBottom: 6 }}>Bio</label>
              <textarea defaultValue="UI/UX Designer passionate about creating clean, functional, and delightful digital experiences." style={{ width: "100%", height: 80, padding: "10px 12px", background: t.surface2, border: `1px solid ${t.border}`, borderRadius: 8, fontSize: 13, color: t.text, outline: "none", resize: "none", fontFamily: "inherit", lineHeight: 1.6 }} />
            </div>
            <div style={{ marginTop: 16, display: "flex", justifyContent: "flex-end" }}>
              <button style={{ height: 36, padding: "0 20px", background: t.text, color: t.bg, border: "none", borderRadius: 8, fontSize: 12.5, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>Save Changes</button>
            </div>
          </div>

          <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, padding: "22px 24px" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: t.text, marginBottom: 16 }}>Activity Summary</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
              {[
                { l: "Reports Created", v: "24" },
                { l: "Dashboards",      v: "6"  },
                { l: "Exports",         v: "38" },
                { l: "Team Members",    v: "5"  },
              ].map((m, i) => (
                <div key={i} style={{ background: t.surface2, borderRadius: 8, padding: "14px 16px", textAlign: "center" }}>
                  <div style={{ fontSize: 22, fontWeight: 600, color: t.greenMid, marginBottom: 4 }}>{m.v}</div>
                  <div style={{ fontSize: 11, color: t.textMuted }}>{m.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}