// SectionsSidebar.tsx
import React from "react";

export default function SectionsSidebar({
  sections,
  active,
  onSelect,
}: {
  sections: string[];
  active: string | null;
  onSelect: (s: string) => void;
}) {
  return (
    <nav style={{ width: 200, borderRight: "1px solid #ddd", padding: 10 }}>
      {sections.map((s) => (
        <div key={s} style={{ marginBottom: 8 }}>
          <button
            onClick={() => onSelect(s)}
            style={{
              width: "100%",
              textAlign: "left",
              padding: "6px 10px",
              border: active === s ? "1px solid #333" : "1px solid #ccc",
              background: active === s ? "#f7f7f7" : "#fff",
              borderRadius: 4,
            }}
          >
            {s}
          </button>
        </div>
      ))}
    </nav>
  );
}
