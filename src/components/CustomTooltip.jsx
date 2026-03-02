export default function CustomTooltip({ active, payload, label, t }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 8, padding: "10px 14px", boxShadow: t.cardShadow }}>
      <p style={{ fontSize: 11, color: t.textMuted, marginBottom: 6 }}>{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ fontSize: 13, fontWeight: 500, color: p.color }}>
          {p.name === "revenue" || p.name === "target" ? "$" : ""}{p.value?.toLocaleString()}
        </p>
      ))}
    </div>
  );
}