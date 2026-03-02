import { reports } from "../data/mockData";

export default function Reports({ t }) {
  return (
    <div style={{ padding: 28, animation: "fadeUp 0.3s ease" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 500, color: t.text, letterSpacing: -0.4 }}>Reports</h2>
          <p style={{ fontSize: 13, color: t.textMuted, marginTop: 4 }}>Download and manage your generated reports</p>
        </div>
        <button style={{ height: 36, padding: "0 16px", background: t.text, color: t.bg, border: "none", borderRadius: 8, fontSize: 12.5, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>
          + Generate Report
        </button>
      </div>

      <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 12, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: t.surface2 }}>
              {["Report Name", "Date", "Type", "Size", "Status", ""].map((h, i) => (
                <th key={i} style={{ fontSize: 11, fontWeight: 500, letterSpacing: 0.5, textTransform: "uppercase", color: t.textMuted, padding: "12px 20px", textAlign: "left", borderBottom: `1px solid ${t.border}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {reports.map((r, i) => (
              <tr key={i} style={{ cursor: "pointer" }}
                onMouseEnter={e => e.currentTarget.style.background = t.surface2}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <td style={{ padding: "14px 20px", fontSize: 14, fontWeight: 500, color: t.text, borderBottom: `1px solid ${t.border}` }}>📄 {r.name}</td>
                <td style={{ padding: "14px 20px", fontSize: 13, color: t.textSoft, borderBottom: `1px solid ${t.border}` }}>{r.date}</td>
                <td style={{ padding: "14px 20px", borderBottom: `1px solid ${t.border}` }}>
                  <span style={{ fontSize: 11, fontWeight: 500, padding: "2px 9px", borderRadius: 20, background: t.blueLight, color: t.blue }}>{r.type}</span>
                </td>
                <td style={{ padding: "14px 20px", fontSize: 13, color: t.textSoft, borderBottom: `1px solid ${t.border}` }}>{r.size}</td>
                <td style={{ padding: "14px 20px", borderBottom: `1px solid ${t.border}` }}>
                  <span style={{ fontSize: 11, fontWeight: 500, padding: "2px 9px", borderRadius: 20, background: r.status === "Ready" ? t.greenLight : t.amberLight, color: r.status === "Ready" ? t.green : t.amber }}>{r.status}</span>
                </td>
                <td style={{ padding: "14px 20px", borderBottom: `1px solid ${t.border}` }}>
                  {r.status === "Ready" && (
                    <button style={{ fontSize: 12, color: t.textMuted, background: t.surface2, border: `1px solid ${t.border}`, padding: "4px 12px", borderRadius: 6, cursor: "pointer", fontFamily: "inherit" }}>↓ Download</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}