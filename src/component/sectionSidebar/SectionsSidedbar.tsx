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
    <nav className="section-nav" aria-label="Resume sections">
      {sections.map((s) => (
        <div className="section-nav-item" key={s}>
          <button
            className={
              active === s
                ? "section-nav-button is-active"
                : "section-nav-button"
            }
            onClick={() => onSelect(s)}
          >
            <span className="section-dot" />
            <span>{s}</span>
            {active === s && <span className="section-arrow">→</span>}
          </button>
        </div>
      ))}
    </nav>
  );
}
